/**
 * Shared case domain types for The Perfect Lie (Lie-or-Lie).
 *
 * SECURITY INVARIANT:
 * `PublicCase` is sent to the client and MUST NEVER contain `culpritId`,
 * `correctEvidenceIds`, `explanation`, or hint solution text.
 * `CaseSolution` and `StoredCaseRecord` live exclusively on the server
 * until a case is solved or locked out.
 */

export type InvestigationStage =
  | 'briefing'
  | 'suspects'
  | 'evidence'
  | 'accusation'
  | 'verdict';

export type EvidenceCategory = 'physical' | 'digital' | 'document' | 'testimony';

export type CaseTimelineEvent = {
  id: string;
  time: string;
  description: string;
  source: string;
};

export type CaseSuspect = {
  id: string;
  name: string;
  role: string;
  motive: string;
  alibi: string;
  demeanor: string;
};

export type CaseStatement = {
  id: string;
  suspectId: string;
  quote: string;
  timestamp: string;
  topic: string;
};

export type CaseEvidence = {
  id: string;
  title: string;
  category: EvidenceCategory;
  summary: string;
  detail: string;
  clueLabel: string;
  inspectionNote: string;
};

export type CaseHintDescriptor = {
  index: number;
  title: string;
  penalty: number;
};

export type PublicCase = {
  id: string;
  caseNumber: number;
  date: string;
  title: string;
  subtitle: string;
  location: string;
  victimOrTarget: string;
  incidentSummary: string;
  timeline: CaseTimelineEvent[];
  suspects: CaseSuspect[];
  statements: CaseStatement[];
  evidence: CaseEvidence[];
  hints: CaseHintDescriptor[];
};

export type CaseSolution = {
  culpritId: string;
  culpritName: string;
  correctEvidenceIds: string[];
  explanation: string;
  contradiction: string;
  timelineBreakdown: string;
  whyOthersAreInnocent: Record<string, string>;
};

export type ServerHint = {
  index: number;
  title: string;
  penalty: number;
  text: string;
};

export type StoredCaseRecord = {
  publicCase: PublicCase;
  hints: ServerHint[];
  solution: CaseSolution;
};

export type CaseSummary = {
  id: string;
  caseNumber: number;
  date: string;
  title: string;
  subtitle: string;
  location: string;
};
