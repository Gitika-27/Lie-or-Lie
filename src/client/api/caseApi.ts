import type {
  AccusationResponse,
  CaseInitResponse,
  HintResponse,
  PlayerSubmission,
  ProgressUpdateRequest,
  ProgressUpdateResponse,
} from '../../shared/api';

export type CaseApiClient = {
  initCase(options?: { caseId?: string; date?: string }): Promise<CaseInitResponse>;
  updateProgress(update: ProgressUpdateRequest): Promise<ProgressUpdateResponse>;
  requestHint(caseId: string, hintIndex: number): Promise<HintResponse>;
  submitAccusation(submission: PlayerSubmission): Promise<AccusationResponse>;
};

async function readJson<T>(res: Response): Promise<T> {
  const data: T = await res.json();
  return data;
}

export const httpCaseApi: CaseApiClient = {
  async initCase(options) {
    const params = new URLSearchParams();
    if (options?.caseId) params.set('caseId', options.caseId);
    if (options?.date) params.set('date', options.date);
    const query = params.toString();
    const url = query ? `/api/init?${query}` : '/api/init';
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to initialize case (${res.status})`);
    }
    return readJson<CaseInitResponse>(res);
  },

  async updateProgress(update) {
    const res = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(update),
    });
    return readJson<ProgressUpdateResponse>(res);
  },

  async requestHint(caseId, hintIndex) {
    const res = await fetch('/api/hint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ caseId, hintIndex }),
    });
    return readJson<HintResponse>(res);
  },

  async submitAccusation(submission) {
    const res = await fetch('/api/accuse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submission),
    });
    return readJson<AccusationResponse>(res);
  },
};
