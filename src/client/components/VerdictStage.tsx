import type { PlayerCaseState } from '../../shared/api';
import type { PublicCase } from '../../shared/case';
import { SuspectPortrait } from './NoirIcons';
import { formatCaseCode } from './noirUtils';

export type VerdictStageProps = {
  publicCase: PublicCase;
  playerState: PlayerCaseState;
  onViewResults: () => void;
};

export const VerdictStage = ({
  publicCase,
  playerState,
  onViewResults,
}: VerdictStageProps) => {
  const verdict = playerState.verdict;
  const breakdown = playerState.scoreBreakdown;

  if (!verdict || !breakdown) {
    return (
      <section
        className="noir-card rounded-2xl p-6 text-center space-y-2"
        aria-label="Verdict sealed"
      >
        <p className="font-dossier-mono text-xs uppercase tracking-widest text-[#c9a24d]">
          Verdict Sealed
        </p>
        <p className="text-sm text-[#b9b1a1]">
          Submit a formal accusation to unseal the case resolution.
        </p>
      </section>
    );
  }

  const culpritIndex = publicCase.suspects.findIndex(
    (s) => s.id === verdict.culpritId
  );
  const culpritSuspect = publicCase.suspects.find(
    (s) => s.id === verdict.culpritId
  );

  const decisiveExhibits = verdict.correctEvidenceIds.map((id) => {
    const ev = publicCase.evidence.find((e) => e.id === id);
    return ev ?? { id, title: id, clueLabel: '' };
  });

  const solved = playerState.solved;

  return (
    <section
      className="noir-card rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-curtain"
      aria-label="Verdict reveal"
    >
      {/* Dramatic Verdict Hero Banner */}
      <div
        className={`relative rounded-xl border p-5 sm:p-6 overflow-hidden ${
          solved
            ? 'bg-gradient-to-br from-[#1d221c] via-[#131715] to-[#0d1012] border-[#c9a24d]/50'
            : 'bg-gradient-to-br from-[#231315] via-[#171012] to-[#0d0e12] border-[#d45153]/50'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="font-dossier-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a24d] block">
              {formatCaseCode(publicCase.caseNumber)} • Official Resolution
            </span>

            <div className="flex items-center gap-3.5 pt-1">
              <SuspectPortrait
                name={verdict.culpritName}
                index={Math.max(0, culpritIndex)}
                culpritHighlight={!solved}
                selected={solved}
              />
              <div>
                <p className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568]">
                  True Culprit Identified
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3]">
                  {verdict.culpritName}
                </h2>
                {culpritSuspect && (
                  <p className="text-xs text-[#c9a24d]">{culpritSuspect.role}</p>
                )}
              </div>
            </div>
          </div>

          {/* Animated Noir Stamp */}
          <div
            className={`animate-noir-stamp px-4 py-2 rounded-lg border-2 font-dossier-mono text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] ${
              solved
                ? 'border-[#7fc4a2] text-[#7fc4a2] bg-[#589678]/10'
                : 'border-[#d45153] text-[#f08b8d] bg-[#a83234]/15'
            }`}
          >
            {solved ? 'Case Solved' : 'Case Closed'}
          </div>
        </div>

        {/* Decisive Evidence Pills */}
        <div className="mt-4 pt-4 border-t border-[#f3eee3]/10 flex flex-wrap items-center gap-2">
          <span className="font-dossier-mono text-[11px] uppercase tracking-wider text-[#b9b1a1]">
            Decisive Proof:
          </span>
          {decisiveExhibits.map((ev) => (
            <span
              key={ev.id}
              className="px-3 py-1 rounded-full bg-[#0b0d11]/90 border border-[#c9a24d]/40 text-xs text-[#e2c275]"
            >
              {ev.title}
              {ev.clueLabel ? ` — ${ev.clueLabel}` : ''}
            </span>
          ))}
        </div>
      </div>

      {/* The Fatal Contradiction */}
      <div className="noir-paper-inset border-l-2 border-l-[#d45153] rounded-r-xl p-4 sm:p-5 space-y-1.5">
        <h3 className="font-dossier-mono text-xs font-bold uppercase tracking-[0.18em] text-[#f08b8d]">
          The Fatal Contradiction
        </h3>
        <p className="font-editorial text-base text-[#f3eee3] leading-relaxed">
          {verdict.contradiction}
        </p>
      </div>

      {/* Narrative Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="noir-paper-inset rounded-xl p-4 space-y-2">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Case Summary
          </h3>
          <p className="text-sm text-[#b9b1a1] leading-relaxed">
            {verdict.explanation}
          </p>
        </div>

        <div className="noir-paper-inset rounded-xl p-4 space-y-2">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Timeline Reconstruction
          </h3>
          <p className="text-sm text-[#b9b1a1] leading-relaxed">
            {verdict.timelineBreakdown}
          </p>
        </div>
      </div>

      {/* Cleared Suspects Ledger */}
      <div className="noir-paper-inset rounded-xl p-4 sm:p-5 space-y-3">
        <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#7fc4a2]">
          Cleared Suspects
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          {Object.entries(verdict.whyOthersAreInnocent).map(([id, reason]) => {
            const suspect = publicCase.suspects.find((s) => s.id === id);
            return (
              <li
                key={id}
                className="rounded-lg bg-[#090a0d]/60 border border-[#f3eee3]/8 p-3 space-y-1"
              >
                <strong className="text-[#f3eee3] block">
                  {suspect ? suspect.name : id}
                </strong>
                <span className="text-[#b9b1a1] leading-relaxed block">
                  {reason}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        <span className="font-dossier-mono text-xs text-[#b9b1a1]">
          Final Case Score:{' '}
          <strong className="text-[#e2c275]">{breakdown.finalScore} pts</strong>
        </span>
        <button
          type="button"
          onClick={onViewResults}
          className="px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm cursor-pointer transition-all shadow-[0_8px_22px_-8px_rgba(201,162,77,0.45)]"
        >
          View Score &amp; Shareable Report →
        </button>
      </footer>
    </section>
  );
};
