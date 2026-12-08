import { showToast } from '@devvit/web/client';
import type { PlayerCaseState, PlayerStats } from '../../shared/api';
import type { CaseEvidence, PublicCase } from '../../shared/case';

export function formatCaseCode(caseNumber: number): string {
  return `CASE #${String(caseNumber).padStart(3, '0')}`;
}

export function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.|Prof\.)\s+/i, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '??';
  if (parts.length === 1) {
    return (parts[0] ?? '?').slice(0, 2).toUpperCase();
  }
  const first = parts[0]?.[0] ?? '';
  const last = parts[parts.length - 1]?.[0] ?? '';
  return `${first}${last}`.toUpperCase();
}

export function getCategoryLabel(category: CaseEvidence['category']): string {
  switch (category) {
    case 'physical':
      return 'Physical Trace';
    case 'digital':
      return 'Digital Log';
    case 'document':
      return 'Archival Document';
    case 'testimony':
      return 'Witness Record';
  }
}

export type DetectiveRank = {
  title: string;
  subtitle: string;
};

export function getDetectiveRank(
  solved: boolean,
  score: number | null
): DetectiveRank {
  if (!solved) {
    return {
      title: 'Cold Case Archive',
      subtitle: 'The alibi held—study the contradiction and return tomorrow.',
    };
  }
  const pts = score ?? 0;
  if (pts >= 1100) {
    return {
      title: 'Chief Inspector',
      subtitle: 'Flawless deduction. Every exhibit examined, zero missteps.',
    };
  }
  if (pts >= 900) {
    return {
      title: 'Senior Detective',
      subtitle: 'Sharp instincts. The fatal contradiction never stood a chance.',
    };
  }
  if (pts >= 600) {
    return {
      title: 'Field Investigator',
      subtitle: 'Case closed under pressure. Solid corroboration.',
    };
  }
  return {
    title: 'Junior Sleuth',
    subtitle: 'Truth uncovered through persistence.',
  };
}

export function buildShareableReport(
  publicCase: PublicCase,
  playerState: PlayerCaseState,
  playerStats: PlayerStats
): string {
  const caseCode = formatCaseCode(publicCase.caseNumber);
  const verdictLine = playerState.solved
    ? `SOLVED • ${playerState.score ?? 0} pts`
    : 'CASE COLD • Locked Out';

  const inspectedSet = new Set(playerState.inspectedEvidenceIds);
  const exhibitGrid = publicCase.evidence
    .map((ev) => (inspectedSet.has(ev.id) ? '◆' : '◇'))
    .join(' ');

  const attemptMarks = playerState.attempts
    .map((a) => (a.correct ? '✓' : '✕'))
    .join(' ');

  return [
    `THE PERFECT LIE — ${caseCode}`,
    `"${publicCase.title}"`,
    `Verdict: ${verdictLine}`,
    `Exhibits Examined: ${exhibitGrid} (${playerState.inspectedEvidenceIds.length}/${publicCase.evidence.length})`,
    `Attempts: ${attemptMarks || '—'} (${playerState.attempts.length}/${playerState.maxAttempts}) | Hints: ${playerState.revealedHints.length}`,
    `Detective Streak: ${playerStats.currentStreak} (Best: ${playerStats.bestStreak})`,
  ].join('\n');
}

export async function copyToClipboardWithToast(text: string): Promise<boolean> {
  let copied = false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (copied) {
    try {
      showToast({
        text: 'Case report copied to clipboard.',
        appearance: 'success',
      });
    } catch {
      // Running outside Devvit host preview
    }
  }
  return copied;
}
