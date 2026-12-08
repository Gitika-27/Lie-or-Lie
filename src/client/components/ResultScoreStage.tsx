import { useMemo, useState } from 'react';
import type { PlayerCaseState, PlayerStats } from '../../shared/api';
import type { CaseSummary, PublicCase } from '../../shared/case';
import { WaxSealEmblem } from './NoirIcons';
import {
  buildShareableReport,
  copyToClipboardWithToast,
  formatCaseCode,
  getDetectiveRank,
} from './noirUtils';

export type ResultScoreStageProps = {
  publicCase: PublicCase;
  playerState: PlayerCaseState;
  playerStats: PlayerStats;
  availableCases?: CaseSummary[];
  onSelectCase?: (caseId: string) => void;
  onBackToVerdict: () => void;
};

export const ResultScoreStage = ({
  publicCase,
  playerState,
  playerStats,
  availableCases = [],
  onSelectCase,
  onBackToVerdict,
}: ResultScoreStageProps) => {
  const [copied, setCopied] = useState(false);
  const [copyFallbackVisible, setCopyFallbackVisible] = useState(false);

  const breakdown = playerState.scoreBreakdown;
  const rank = getDetectiveRank(playerState.solved, playerState.score);

  const shareText = useMemo(
    () => buildShareableReport(publicCase, playerState, playerStats),
    [publicCase, playerState, playerStats]
  );

  const nextUnsolvedCase = useMemo(() => {
    const solvedIds = new Set(playerStats.solvedCaseIds);
    return availableCases.find(
      (c) => c.id !== publicCase.id && !solvedIds.has(c.id)
    );
  }, [availableCases, publicCase.id, playerStats.solvedCaseIds]);

  const handleCopyReport = async () => {
    const ok = await copyToClipboardWithToast(shareText);
    if (ok) {
      setCopied(true);
      setCopyFallbackVisible(false);
      window.setTimeout(() => setCopied(false), 2600);
    } else {
      setCopyFallbackVisible(true);
    }
  };

  if (!breakdown) {
    return (
      <section
        className="noir-card rounded-2xl p-6 text-center space-y-2"
        aria-label="Case results"
      >
        <p className="text-sm text-[#b9b1a1]">
          Complete the investigation to generate your detective report.
        </p>
      </section>
    );
  }

  return (
    <section
      className="noir-card-gold rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-curtain"
      aria-label="Score and shareable results"
    >
      {/* Hero Score & Rank */}
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-[#f3eee3]/10 pb-5">
        <div className="flex items-center gap-4">
          <WaxSealEmblem className="w-14 h-14 shrink-0" />
          <div className="space-y-1">
            <span className="font-dossier-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a24d]">
              {formatCaseCode(publicCase.caseNumber)} • Final Evaluation
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3]">
              {rank.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#b9b1a1]">{rank.subtitle}</p>
          </div>
        </div>

        <div className="noir-paper-inset rounded-xl px-5 py-3 text-center min-w-[130px] border border-[#c9a24d]/40">
          <span className="font-editorial text-3xl sm:text-4xl font-bold text-[#e2c275] block">
            {breakdown.finalScore}
          </span>
          <span className="font-dossier-mono text-[10px] uppercase tracking-[0.22em] text-[#7b7568]">
            Final Score
          </span>
        </div>
      </header>

      {/* Score Breakdown & Career Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="noir-paper-inset rounded-xl p-4 sm:p-5 space-y-3">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Score Ledger
          </h3>
          <table className="w-full text-xs text-[#b9b1a1]">
            <tbody>
              <tr className="border-b border-[#f3eee3]/8">
                <td className="py-2">Base Case Reward</td>
                <td className="py-2 text-right font-dossier-mono font-semibold text-[#f3eee3]">
                  +{breakdown.baseScore}
                </td>
              </tr>
              <tr className="border-b border-[#f3eee3]/8">
                <td className="py-2">
                  Thoroughness Bonus ({playerState.inspectedEvidenceIds.length}/
                  {publicCase.evidence.length} examined)
                </td>
                <td className="py-2 text-right font-dossier-mono font-semibold text-[#7fc4a2]">
                  +{breakdown.evidenceBonus}
                </td>
              </tr>
              <tr className="border-b border-[#f3eee3]/8">
                <td className="py-2">
                  Hint Penalties ({playerState.revealedHints.length})
                </td>
                <td className="py-2 text-right font-dossier-mono font-semibold text-[#f08b8d]">
                  -{breakdown.hintPenalty}
                </td>
              </tr>
              <tr className="border-b border-[#f3eee3]/8">
                <td className="py-2">Wrong Accusation Penalties</td>
                <td className="py-2 text-right font-dossier-mono font-semibold text-[#f08b8d]">
                  -{breakdown.wrongAccusationPenalty}
                </td>
              </tr>
              <tr>
                <td className="pt-3 font-semibold text-[#e2c275]">
                  Net Case Score
                </td>
                <td className="pt-3 text-right font-dossier-mono font-bold text-[#e2c275] text-sm">
                  {breakdown.finalScore} pts
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="noir-paper-inset rounded-xl p-4 sm:p-5 space-y-3">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Detective Record ({playerStats.username})
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-[#090a0d]/60 border border-[#f3eee3]/8 p-3">
              <span className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#7b7568] block">
                Cases Solved
              </span>
              <strong className="font-editorial text-xl text-[#f3eee3]">
                {playerStats.casesSolved}{' '}
                <span className="text-xs font-normal text-[#7b7568]">
                  / {playerStats.casesPlayed}
                </span>
              </strong>
            </div>
            <div className="rounded-lg bg-[#090a0d]/60 border border-[#f3eee3]/8 p-3">
              <span className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#7b7568] block">
                Career Score
              </span>
              <strong className="font-editorial text-xl text-[#e2c275]">
                {playerStats.totalScore}
              </strong>
            </div>
            <div className="rounded-lg bg-[#090a0d]/60 border border-[#f3eee3]/8 p-3">
              <span className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#7b7568] block">
                Current Streak
              </span>
              <strong className="font-editorial text-xl text-[#f3eee3]">
                {playerStats.currentStreak}
              </strong>
            </div>
            <div className="rounded-lg bg-[#090a0d]/60 border border-[#f3eee3]/8 p-3">
              <span className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#7b7568] block">
                Best Streak
              </span>
              <strong className="font-editorial text-xl text-[#f3eee3]">
                {playerStats.bestStreak}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Shareable Noir Report Card */}
      <div className="noir-paper-inset rounded-xl p-4 sm:p-5 space-y-3 border border-[#c9a24d]/25">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
              Shareable Case Dispatch (Spoiler-Free)
            </h3>
            <p className="text-xs text-[#7b7568] mt-0.5">
              Post your deduction record in the Reddit comments without spoiling
              the culprit.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              void handleCopyReport();
            }}
            className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all active:scale-[0.98] ${
              copied
                ? 'bg-[#589678] text-[#090a0d]'
                : 'bg-[#c9a24d] hover:bg-[#e2c275] text-[#090a0d]'
            }`}
          >
            {copied ? 'Copied Dispatch ✓' : 'Copy Shareable Report'}
          </button>
        </div>

        <pre className="rounded-lg bg-[#090a0d]/85 border border-[#f3eee3]/8 p-3.5 font-dossier-mono text-xs text-[#f3eee3]/90 whitespace-pre-wrap leading-relaxed overflow-x-auto">
          {shareText}
        </pre>

        {copyFallbackVisible && (
          <p className="text-xs text-[#e2c275]">
            Clipboard access is restricted in this preview — select and copy the
            dispatch text above manually.
          </p>
        )}
      </div>

      {/* Footer Actions */}
      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        <button
          type="button"
          onClick={onBackToVerdict}
          className="px-4 py-2 rounded-lg bg-[#171a23] hover:bg-[#1f2330] border border-[#f3eee3]/12 text-xs font-medium text-[#b9b1a1] cursor-pointer transition-colors"
        >
          ← Review Verdict Breakdown
        </button>

        {nextUnsolvedCase && onSelectCase && (
          <button
            type="button"
            onClick={() => onSelectCase(nextUnsolvedCase.id)}
            className="px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm cursor-pointer transition-all shadow-[0_8px_22px_-8px_rgba(201,162,77,0.45)]"
          >
            Next Case: #{nextUnsolvedCase.caseNumber} {nextUnsolvedCase.title} →
          </button>
        )}
      </footer>
    </section>
  );
};
