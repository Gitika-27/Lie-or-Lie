import { Hono } from 'hono';
import { context, reddit, redis } from '@devvit/web/server';
import type {
  AccusationResponse,
  CaseInitResponse,
  ErrorResponse,
  HintResponse,
  PlayerSubmission,
  ProgressUpdateRequest,
  ProgressUpdateResponse,
} from '../../shared/api';
import type { InvestigationStage } from '../../shared/case';
import { DetectiveEngine } from '../game/detectiveEngine';
import { RedisStateStore, type StateStore } from '../storage/stateStore';

export type ApiRouterDeps = {
  store: StateStore;
  getPostId: () => string | undefined;
  getUsername: () => Promise<string>;
};

const VALID_STAGES = new Set<string>([
  'briefing',
  'suspects',
  'evidence',
  'accusation',
  'verdict',
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isInvestigationStage(value: unknown): value is InvestigationStage {
  return typeof value === 'string' && VALID_STAGES.has(value);
}

export function createApiRouter(deps: ApiRouterDeps): Hono {
  const router = new Hono();
  const engine = new DetectiveEngine(deps.store);

  router.get('/init', async (c) => {
    const postId = deps.getPostId();
    if (!postId) {
      return c.json<ErrorResponse>(
        {
          status: 'error',
          message: 'postId is required but missing from context',
        },
        400
      );
    }

    try {
      const username = await deps.getUsername();
      const caseId = c.req.query('caseId');
      const date = c.req.query('date');
      const selection = caseId
        ? { caseId }
        : date
          ? { date }
          : undefined;

      const payload = await engine.loadCase(username, postId, selection);
      if (!payload) {
        return c.json<ErrorResponse>(
          { status: 'error', message: 'Requested case was not found.' },
          404
        );
      }
      return c.json<CaseInitResponse>(payload);
    } catch (error) {
      const message =
        error instanceof Error
          ? `Initialization failed: ${error.message}`
          : 'Unknown error during initialization';
      return c.json<ErrorResponse>({ status: 'error', message }, 400);
    }
  });

  router.get('/case/:caseId', async (c) => {
    const postId = deps.getPostId();
    if (!postId) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'postId is required' },
        400
      );
    }

    const username = await deps.getUsername();
    const payload = await engine.loadCase(username, postId, {
      caseId: c.req.param('caseId'),
    });
    if (!payload) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'Case not found.' },
        404
      );
    }
    return c.json<CaseInitResponse>(payload);
  });

  router.post('/progress', async (c) => {
    const postId = deps.getPostId();
    if (!postId) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'postId is required' },
        400
      );
    }

    const body: unknown = await c.req.json().catch(() => null);
    if (!isRecord(body) || typeof body.caseId !== 'string') {
      return c.json<ProgressUpdateResponse>(
        { ok: false, message: 'caseId is required.' },
        400
      );
    }

    const update: ProgressUpdateRequest = { caseId: body.caseId };
    if (isInvestigationStage(body.stage)) {
      update.stage = body.stage;
    } else if (body.stage !== undefined) {
      return c.json<ProgressUpdateResponse>(
        { ok: false, message: 'Invalid stage value.' },
        400
      );
    }

    if (
      typeof body.selectedSuspectId === 'string' ||
      body.selectedSuspectId === null
    ) {
      update.selectedSuspectId = body.selectedSuspectId;
    }
    if (isStringArray(body.selectedEvidenceIds)) {
      update.selectedEvidenceIds = body.selectedEvidenceIds;
    }
    if (isStringArray(body.inspectedEvidenceIds)) {
      update.inspectedEvidenceIds = body.inspectedEvidenceIds;
    }

    const username = await deps.getUsername();
    const result = await engine.updateProgress(username, update);
    if (!result.ok) {
      return c.json<ProgressUpdateResponse>(result, 400);
    }
    return c.json<ProgressUpdateResponse>(result);
  });

  router.post('/hint', async (c) => {
    const postId = deps.getPostId();
    if (!postId) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'postId is required' },
        400
      );
    }

    const body: unknown = await c.req.json().catch(() => null);
    if (
      !isRecord(body) ||
      typeof body.caseId !== 'string' ||
      typeof body.hintIndex !== 'number' ||
      !Number.isInteger(body.hintIndex) ||
      body.hintIndex < 0
    ) {
      return c.json<HintResponse>(
        { ok: false, message: 'Valid caseId and hintIndex are required.' },
        400
      );
    }

    const username = await deps.getUsername();
    const result = await engine.requestHint(
      username,
      body.caseId,
      body.hintIndex
    );
    if (!result.ok) {
      return c.json<HintResponse>(result, 400);
    }
    return c.json<HintResponse>(result);
  });

  router.post('/accuse', async (c) => {
    const postId = deps.getPostId();
    if (!postId) {
      return c.json<ErrorResponse>(
        { status: 'error', message: 'postId is required' },
        400
      );
    }

    const body: unknown = await c.req.json().catch(() => null);
    if (!isRecord(body)) {
      return c.json<AccusationResponse>(
        {
          ok: false,
          code: 'INCOMPLETE_SUBMISSION',
          message: 'Submission payload is required.',
          attemptsRemaining: 0,
        },
        400
      );
    }

    const submission: PlayerSubmission = {
      caseId: typeof body.caseId === 'string' ? body.caseId : '',
      suspectId: typeof body.suspectId === 'string' ? body.suspectId : '',
      evidenceIds: isStringArray(body.evidenceIds) ? body.evidenceIds : [],
    };

    const username = await deps.getUsername();
    const result = await engine.submitAccusation(username, submission);

    if (result.code === 'CASE_NOT_FOUND') {
      return c.json<AccusationResponse>(result, 404);
    }
    if (result.code === 'ALREADY_COMPLETED') {
      return c.json<AccusationResponse>(result, 409);
    }
    if (
      result.code === 'INCOMPLETE_SUBMISSION' ||
      result.code === 'INVALID_SELECTION'
    ) {
      return c.json<AccusationResponse>(result, 400);
    }

    return c.json<AccusationResponse>(result);
  });

  return router;
}

export const api = createApiRouter({
  store: new RedisStateStore(redis),
  getPostId: () => context.postId,
  getUsername: async () => {
    const username = await reddit.getCurrentUsername();
    return username ?? 'anonymous';
  },
});
