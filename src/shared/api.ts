import type {
  CaseSolution,
  CaseSummary,
  InvestigationStage,
  PublicCase,
} from './case';

export type PlayerSubmission = {
  caseId: string;
  suspectId: string;
  evidenceIds: string[];
};

export type PlayerStats = {
  username: string;
  casesPlayed: number;
  casesSolved: number;
  totalScore: number;
  currentStreak: number;
  bestStreak: number;
  solvedCaseIds: string[];
};

export type ScoreBreakdown = {
  baseScore: number;
  evidenceBonus: number;
  hintPenalty: number;
  wrongAccusationPenalty: number;
  finalScore: number;
};

export type RevealedHint = {
  index: number;
  title: string;
  text: string;
  penalty: number;
};

export type AttemptRecord = {
  attemptNumber: number;
  suspectId: string;
  evidenceIds: string[];
  correct: boolean;
  timestamp: string;
};

export type PlayerCaseState = {
  caseId: string;
  stage: InvestigationStage;
  selectedSuspectId: string | null;
  selectedEvidenceIds: string[];
  inspectedEvidenceIds: string[];
  revealedHints: RevealedHint[];
  attempts: AttemptRecord[];
  maxAttempts: number;
  solved: boolean;
  lockedOut: boolean;
  score: number | null;
  scoreBreakdown: ScoreBreakdown | null;
  verdict: CaseSolution | null;
};

export type CaseInitResponse = {
  type: 'init';
  postId: string;
  username: string;
  publicCase: PublicCase;
  availableCases: CaseSummary[];
  playerState: PlayerCaseState;
  playerStats: PlayerStats;
};

export type ProgressUpdateRequest = {
  caseId: string;
  stage?: InvestigationStage;
  selectedSuspectId?: string | null;
  selectedEvidenceIds?: string[];
  inspectedEvidenceIds?: string[];
};

export type ProgressUpdateResponse =
  | {
      ok: true;
      playerState: PlayerCaseState;
    }
  | {
      ok: false;
      message: string;
    };

export type HintRequest = {
  caseId: string;
  hintIndex: number;
};

export type HintResponse =
  | {
      ok: true;
      hint: RevealedHint;
      playerState: PlayerCaseState;
    }
  | {
      ok: false;
      message: string;
    };

export type SubmissionResultCode =
  | 'SOLVED'
  | 'INCORRECT'
  | 'LOCKED_OUT'
  | 'INCOMPLETE_SUBMISSION'
  | 'INVALID_SELECTION'
  | 'ALREADY_COMPLETED'
  | 'CASE_NOT_FOUND';

export type AccusationResponse = {
  ok: boolean;
  code: SubmissionResultCode;
  message: string;
  attemptsRemaining: number;
  playerState?: PlayerCaseState;
  playerStats?: PlayerStats;
};

export type ErrorResponse = {
  status: 'error';
  message: string;
};
