import type {
  AccusationResponse,
  AttemptRecord,
  CaseInitResponse,
  HintResponse,
  PlayerCaseState,
  PlayerStats,
  PlayerSubmission,
  ProgressUpdateRequest,
  ProgressUpdateResponse,
  ScoreBreakdown,
} from '../../shared/api';
import type {
  CaseSolution,
  InvestigationStage,
  StoredCaseRecord,
} from '../../shared/case';
import {
  findCaseRecord,
  getAllCaseSummaries,
  getDailyCaseRecord,
  toPublicCase,
} from '../cases/caseRepository';
import type { StateStore } from '../storage/stateStore';

export const DEFAULT_MAX_ATTEMPTS = 2;
export const BASE_SCORE = 1000;
export const WRONG_ACCUSATION_PENALTY = 250;
export const EVIDENCE_BONUS = 100;
export const MIN_SOLVED_SCORE = 100;

const VALID_STAGES: ReadonlySet<InvestigationStage> = new Set([
  'briefing',
  'suspects',
  'evidence',
  'accusation',
  'verdict',
]);

export type DetectiveEngineOptions = {
  maxAttempts?: number;
};

export class DetectiveEngine {
  private readonly store: StateStore;
  private readonly maxAttempts: number;
  private readonly locks = new Map<string, Promise<unknown>>();

  constructor(store: StateStore, options: DetectiveEngineOptions = {}) {
    this.store = store;
    this.maxAttempts = options.maxAttempts ?? DEFAULT_MAX_ATTEMPTS;
  }

  private async withLock<T>(
    username: string,
    caseId: string,
    fn: () => Promise<T>
  ): Promise<T> {
    const key = `${username}::${caseId}`;
    const prev = this.locks.get(key) ?? Promise.resolve();
    const next = prev.catch(() => undefined).then(fn);
    this.locks.set(key, next);
    try {
      return await next;
    } finally {
      if (this.locks.get(key) === next) {
        this.locks.delete(key);
      }
    }
  }

  private createInitialState(caseId: string): PlayerCaseState {
    return {
      caseId,
      stage: 'briefing',
      selectedSuspectId: null,
      selectedEvidenceIds: [],
      inspectedEvidenceIds: [],
      revealedHints: [],
      attempts: [],
      maxAttempts: this.maxAttempts,
      solved: false,
      lockedOut: false,
      score: null,
      scoreBreakdown: null,
      verdict: null,
    };
  }

  private createInitialStats(username: string): PlayerStats {
    return {
      username,
      casesPlayed: 0,
      casesSolved: 0,
      totalScore: 0,
      currentStreak: 0,
      bestStreak: 0,
      solvedCaseIds: [],
    };
  }

  private async getOrCreateState(
    username: string,
    caseId: string
  ): Promise<PlayerCaseState> {
    const existing = await this.store.getCaseState(username, caseId);
    if (existing) return existing;
    const created = this.createInitialState(caseId);
    await this.store.setCaseState(username, caseId, created);
    return created;
  }

  private async getOrCreateStats(username: string): Promise<PlayerStats> {
    const existing = await this.store.getPlayerStats(username);
    if (existing) return existing;
    const created = this.createInitialStats(username);
    await this.store.setPlayerStats(username, created);
    return created;
  }

  private sanitizeState(state: PlayerCaseState): PlayerCaseState {
    const completed = state.solved || state.lockedOut;
    return {
      ...state,
      selectedEvidenceIds: [...state.selectedEvidenceIds],
      inspectedEvidenceIds: [...state.inspectedEvidenceIds],
      revealedHints: state.revealedHints.map((h) => ({ ...h })),
      attempts: state.attempts.map((a) => ({
        ...a,
        evidenceIds: [...a.evidenceIds],
      })),
      verdict: completed ? cloneSolution(state.verdict) : null,
    };
  }

  async loadCase(
    username: string,
    postId: string,
    selection?: { caseId?: string; date?: string }
  ): Promise<CaseInitResponse | null> {
    const record = selection?.caseId
      ? findCaseRecord(selection.caseId)
      : getDailyCaseRecord(selection?.date);

    if (!record) return null;

    const [state, stats] = await Promise.all([
      this.getOrCreateState(username, record.publicCase.id),
      this.getOrCreateStats(username),
    ]);

    return {
      type: 'init',
      postId,
      username,
      publicCase: toPublicCase(record),
      availableCases: getAllCaseSummaries(),
      playerState: this.sanitizeState(state),
      playerStats: { ...stats, solvedCaseIds: [...stats.solvedCaseIds] },
    };
  }

  async updateProgress(
    username: string,
    update: ProgressUpdateRequest
  ): Promise<ProgressUpdateResponse> {
    const record = findCaseRecord(update.caseId);
    if (!record) {
      return { ok: false, message: 'Case not found.' };
    }

    return this.withLock(username, record.publicCase.id, async () => {
      const state = await this.getOrCreateState(username, record.publicCase.id);

      if (update.stage !== undefined) {
        if (!VALID_STAGES.has(update.stage)) {
          return { ok: false, message: 'Invalid investigation stage.' };
        }
        if (update.stage === 'verdict' && !state.solved && !state.lockedOut) {
          return {
            ok: false,
            message: 'Verdict remains sealed until the case is resolved.',
          };
        }
        state.stage = update.stage;
      }

      if (!state.solved && !state.lockedOut) {
        if (update.selectedSuspectId !== undefined) {
          if (
            update.selectedSuspectId !== null &&
            !record.publicCase.suspects.some(
              (s) => s.id === update.selectedSuspectId
            )
          ) {
            return { ok: false, message: 'Invalid suspect selection.' };
          }
          state.selectedSuspectId = update.selectedSuspectId;
        }

        if (update.selectedEvidenceIds !== undefined) {
          const validIds = new Set(record.publicCase.evidence.map((e) => e.id));
          const uniqueSelected: string[] = [];
          for (const id of update.selectedEvidenceIds) {
            if (!validIds.has(id)) {
              return { ok: false, message: 'Invalid evidence selection.' };
            }
            if (!uniqueSelected.includes(id)) {
              uniqueSelected.push(id);
            }
          }
          state.selectedEvidenceIds = uniqueSelected;
        }
      }

      if (update.inspectedEvidenceIds !== undefined) {
        const validIds = new Set(record.publicCase.evidence.map((e) => e.id));
        const merged = new Set(state.inspectedEvidenceIds);
        for (const id of update.inspectedEvidenceIds) {
          if (validIds.has(id)) {
            merged.add(id);
          }
        }
        state.inspectedEvidenceIds = Array.from(merged);
      }

      await this.store.setCaseState(username, record.publicCase.id, state);
      return { ok: true, playerState: this.sanitizeState(state) };
    });
  }

  async requestHint(
    username: string,
    caseId: string,
    hintIndex: number
  ): Promise<HintResponse> {
    const record = findCaseRecord(caseId);
    if (!record) {
      return { ok: false, message: 'Case not found.' };
    }

    return this.withLock(username, caseId, async () => {
      const state = await this.getOrCreateState(username, caseId);

      const existing = state.revealedHints.find((h) => h.index === hintIndex);
      if (existing) {
        return {
          ok: true,
          hint: { ...existing },
          playerState: this.sanitizeState(state),
        };
      }

      if (state.solved || state.lockedOut) {
        return {
          ok: false,
          message: 'Cannot unlock hints after the case is closed.',
        };
      }

      const serverHint = record.hints.find((h) => h.index === hintIndex);
      if (!serverHint) {
        return { ok: false, message: 'Requested hint does not exist.' };
      }

      const revealed = {
        index: serverHint.index,
        title: serverHint.title,
        text: serverHint.text,
        penalty: serverHint.penalty,
      };

      state.revealedHints = [...state.revealedHints, revealed].sort(
        (a, b) => a.index - b.index
      );
      await this.store.setCaseState(username, caseId, state);

      return {
        ok: true,
        hint: { ...revealed },
        playerState: this.sanitizeState(state),
      };
    });
  }

  async submitAccusation(
    username: string,
    submission: PlayerSubmission
  ): Promise<AccusationResponse> {
    const caseId = submission.caseId.trim();
    const suspectId = submission.suspectId.trim();
    const normalizedEvidenceIds = Array.from(
      new Set(
        submission.evidenceIds
          .map((id) => id.trim())
          .filter((id) => id.length > 0)
      )
    );

    if (!caseId) {
      return {
        ok: false,
        code: 'INCOMPLETE_SUBMISSION',
        message: 'Case identifier is required.',
        attemptsRemaining: this.maxAttempts,
      };
    }

    const record = findCaseRecord(caseId);
    if (!record) {
      return {
        ok: false,
        code: 'CASE_NOT_FOUND',
        message: 'Case not found.',
        attemptsRemaining: 0,
      };
    }

    return this.withLock(username, caseId, async () => {
      const state = await this.getOrCreateState(username, caseId);
      const stats = await this.getOrCreateStats(username);
      const remainingBefore = Math.max(
        0,
        state.maxAttempts - state.attempts.length
      );

      if (state.solved || state.lockedOut) {
        return {
          ok: false,
          code: 'ALREADY_COMPLETED',
          message: state.solved
            ? 'Case already solved. Repeated submissions cannot alter your score.'
            : 'No attempts remaining. This case is already closed.',
          attemptsRemaining: 0,
          playerState: this.sanitizeState(state),
          playerStats: { ...stats, solvedCaseIds: [...stats.solvedCaseIds] },
        };
      }

      if (!suspectId || normalizedEvidenceIds.length === 0) {
        return {
          ok: false,
          code: 'INCOMPLETE_SUBMISSION',
          message:
            'Incomplete accusation: select both a prime suspect and at least one decisive piece of evidence.',
          attemptsRemaining: remainingBefore,
          playerState: this.sanitizeState(state),
        };
      }

      const suspectExists = record.publicCase.suspects.some(
        (s) => s.id === suspectId
      );
      const validEvidenceIds = new Set(
        record.publicCase.evidence.map((e) => e.id)
      );
      const allEvidenceValid = normalizedEvidenceIds.every((id) =>
        validEvidenceIds.has(id)
      );

      if (!suspectExists || !allEvidenceValid) {
        return {
          ok: false,
          code: 'INVALID_SELECTION',
          message: 'Selected suspect or evidence does not belong to this case.',
          attemptsRemaining: remainingBefore,
          playerState: this.sanitizeState(state),
        };
      }

      const suspectMatches = suspectId === record.solution.culpritId;
      const evidenceMatches = setsEqual(
        normalizedEvidenceIds,
        record.solution.correctEvidenceIds
      );
      const correct = suspectMatches && evidenceMatches;

      const attempt: AttemptRecord = {
        attemptNumber: state.attempts.length + 1,
        suspectId,
        evidenceIds: normalizedEvidenceIds,
        correct,
        timestamp: new Date().toISOString(),
      };

      state.selectedSuspectId = suspectId;
      state.selectedEvidenceIds = normalizedEvidenceIds;
      state.attempts = [...state.attempts, attempt];

      const attemptsRemaining = Math.max(
        0,
        state.maxAttempts - state.attempts.length
      );

      if (correct) {
        const breakdown = this.computeSolvedScore(record, state);
        state.solved = true;
        state.stage = 'verdict';
        state.score = breakdown.finalScore;
        state.scoreBreakdown = breakdown;
        state.verdict = cloneSolution(record.solution);

        const nextStats = this.recordCompletionStats(
          stats,
          caseId,
          true,
          breakdown.finalScore
        );

        await Promise.all([
          this.store.setCaseState(username, caseId, state),
          this.store.setPlayerStats(username, nextStats),
        ]);

        return {
          ok: true,
          code: 'SOLVED',
          message:
            'Case cracked! Your accusation pinpoints both the culprit and decisive contradiction.',
          attemptsRemaining,
          playerState: this.sanitizeState(state),
          playerStats: {
            ...nextStats,
            solvedCaseIds: [...nextStats.solvedCaseIds],
          },
        };
      }

      if (attemptsRemaining === 0) {
        const breakdown = this.computeLockedOutScore(state);
        state.lockedOut = true;
        state.stage = 'verdict';
        state.score = 0;
        state.scoreBreakdown = breakdown;
        state.verdict = cloneSolution(record.solution);

        const nextStats = this.recordCompletionStats(stats, caseId, false, 0);

        await Promise.all([
          this.store.setCaseState(username, caseId, state),
          this.store.setPlayerStats(username, nextStats),
        ]);

        return {
          ok: false,
          code: 'LOCKED_OUT',
          message:
            'Incorrect accusation. Maximum attempts exhausted — the sealed verdict is now revealed.',
          attemptsRemaining: 0,
          playerState: this.sanitizeState(state),
          playerStats: {
            ...nextStats,
            solvedCaseIds: [...nextStats.solvedCaseIds],
          },
        };
      }

      await this.store.setCaseState(username, caseId, state);

      return {
        ok: false,
        code: 'INCORRECT',
        message: `Accusation rejected — the evidence does not prove your selection. ${attemptsRemaining} attempt${attemptsRemaining === 1 ? '' : 's'} remaining.`,
        attemptsRemaining,
        playerState: this.sanitizeState(state),
      };
    });
  }

  private recordCompletionStats(
    stats: PlayerStats,
    caseId: string,
    solved: boolean,
    scoreEarned: number
  ): PlayerStats {
    if (stats.solvedCaseIds.includes(caseId)) {
      return stats;
    }

    const casesPlayed = stats.casesPlayed + 1;
    if (solved) {
      const currentStreak = stats.currentStreak + 1;
      return {
        ...stats,
        casesPlayed,
        casesSolved: stats.casesSolved + 1,
        totalScore: stats.totalScore + scoreEarned,
        currentStreak,
        bestStreak: Math.max(stats.bestStreak, currentStreak),
        solvedCaseIds: [...stats.solvedCaseIds, caseId],
      };
    }

    return {
      ...stats,
      casesPlayed,
      currentStreak: 0,
    };
  }

  private computeHintPenalty(state: PlayerCaseState): number {
    return state.revealedHints.reduce((sum, h) => sum + h.penalty, 0);
  }

  private computeSolvedScore(
    record: StoredCaseRecord,
    state: PlayerCaseState
  ): ScoreBreakdown {
    const hintPenalty = this.computeHintPenalty(state);
    const wrongAttempts = state.attempts.filter((a) => !a.correct).length;
    const wrongAccusationPenalty = wrongAttempts * WRONG_ACCUSATION_PENALTY;
    const inspectedSet = new Set(state.inspectedEvidenceIds);
    const inspectedAll = record.publicCase.evidence.every((ev) =>
      inspectedSet.has(ev.id)
    );
    const evidenceBonus = inspectedAll ? EVIDENCE_BONUS : 0;

    const raw =
      BASE_SCORE + evidenceBonus - hintPenalty - wrongAccusationPenalty;

    return {
      baseScore: BASE_SCORE,
      evidenceBonus,
      hintPenalty,
      wrongAccusationPenalty,
      finalScore: Math.max(MIN_SOLVED_SCORE, raw),
    };
  }

  private computeLockedOutScore(state: PlayerCaseState): ScoreBreakdown {
    const hintPenalty = this.computeHintPenalty(state);
    const wrongAttempts = state.attempts.filter((a) => !a.correct).length;
    return {
      baseScore: 0,
      evidenceBonus: 0,
      hintPenalty,
      wrongAccusationPenalty: wrongAttempts * WRONG_ACCUSATION_PENALTY,
      finalScore: 0,
    };
  }
}

function setsEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((item) => setB.has(item));
}

function cloneSolution(solution: CaseSolution | null): CaseSolution | null {
  if (!solution) return null;
  return {
    ...solution,
    correctEvidenceIds: [...solution.correctEvidenceIds],
    whyOthersAreInnocent: { ...solution.whyOthersAreInnocent },
  };
}
