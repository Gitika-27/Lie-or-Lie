import type { PlayerCaseState, PlayerStats } from '../../shared/api';

export type StateStore = {
  getCaseState(username: string, caseId: string): Promise<PlayerCaseState | null>;
  setCaseState(
    username: string,
    caseId: string,
    state: PlayerCaseState
  ): Promise<void>;
  getPlayerStats(username: string): Promise<PlayerStats | null>;
  setPlayerStats(username: string, stats: PlayerStats): Promise<void>;
};

export class InMemoryStateStore implements StateStore {
  private readonly caseStates = new Map<string, PlayerCaseState>();
  private readonly statsMap = new Map<string, PlayerStats>();

  private caseKey(username: string, caseId: string): string {
    return `${username}::${caseId}`;
  }

  async getCaseState(
    username: string,
    caseId: string
  ): Promise<PlayerCaseState | null> {
    const found = this.caseStates.get(this.caseKey(username, caseId));
    return found ? structuredClone(found) : null;
  }

  async setCaseState(
    username: string,
    caseId: string,
    state: PlayerCaseState
  ): Promise<void> {
    this.caseStates.set(this.caseKey(username, caseId), structuredClone(state));
  }

  async getPlayerStats(username: string): Promise<PlayerStats | null> {
    const found = this.statsMap.get(username);
    return found ? structuredClone(found) : null;
  }

  async setPlayerStats(username: string, stats: PlayerStats): Promise<void> {
    this.statsMap.set(username, structuredClone(stats));
  }
}

export type RedisClient = {
  get(key: string): Promise<string | undefined | null>;
  set(key: string, value: string): Promise<unknown>;
};

export class RedisStateStore implements StateStore {
  private readonly redis: RedisClient;

  constructor(redis: RedisClient) {
    this.redis = redis;
  }

  private caseKey(username: string, caseId: string): string {
    return `lie_or_lie:v1:user:${username}:case:${caseId}`;
  }

  private statsKey(username: string): string {
    return `lie_or_lie:v1:user:${username}:stats`;
  }

  async getCaseState(
    username: string,
    caseId: string
  ): Promise<PlayerCaseState | null> {
    const raw = await this.redis.get(this.caseKey(username, caseId));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isPlayerCaseState(parsed) ? parsed : null;
  }

  async setCaseState(
    username: string,
    caseId: string,
    state: PlayerCaseState
  ): Promise<void> {
    await this.redis.set(this.caseKey(username, caseId), JSON.stringify(state));
  }

  async getPlayerStats(username: string): Promise<PlayerStats | null> {
    const raw = await this.redis.get(this.statsKey(username));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return isPlayerStats(parsed) ? parsed : null;
  }

  async setPlayerStats(username: string, stats: PlayerStats): Promise<void> {
    await this.redis.set(this.statsKey(username), JSON.stringify(stats));
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPlayerCaseState(value: unknown): value is PlayerCaseState {
  if (!isRecord(value)) return false;
  return (
    typeof value.caseId === 'string' &&
    typeof value.stage === 'string' &&
    Array.isArray(value.selectedEvidenceIds) &&
    Array.isArray(value.inspectedEvidenceIds) &&
    Array.isArray(value.revealedHints) &&
    Array.isArray(value.attempts) &&
    typeof value.solved === 'boolean' &&
    typeof value.lockedOut === 'boolean'
  );
}

function isPlayerStats(value: unknown): value is PlayerStats {
  if (!isRecord(value)) return false;
  return (
    typeof value.username === 'string' &&
    typeof value.casesPlayed === 'number' &&
    typeof value.casesSolved === 'number' &&
    typeof value.totalScore === 'number' &&
    Array.isArray(value.solvedCaseIds)
  );
}
