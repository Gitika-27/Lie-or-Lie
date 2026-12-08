import type { PlayerCaseState } from '../../shared/api';
import type { PublicCase } from '../../shared/case';
import { EvidenceCategoryIcon, SuspectPortrait } from './NoirIcons';

export type AccusationStageProps = {
  publicCase: PublicCase;
  playerState: PlayerCaseState;
  submitting: boolean;
  feedbackMessage: string | null;
  onSelectSuspect: (suspectId: string) => void;
  onToggleEvidence: (evidenceId: string) => void;
  onSubmit: () => void;
  onReviewComparison?: () => void;
};

export const AccusationStage = ({
  publicCase,
  playerState,
  submitting,
  feedbackMessage,
  onSelectSuspect,
  onToggleEvidence,
  onSubmit,
  onReviewComparison,
}: AccusationStageProps) => {
  const attemptsRemaining = Math.max(
    0,
    playerState.maxAttempts - playerState.attempts.length
  );
  const isCompleted = playerState.solved || playerState.lockedOut;
  const isFinalAttempt = attemptsRemaining === 1 && !isCompleted;

  return (
    <section
      className="noir-card rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-enter"
      aria-label="Final accusation"
    >
      {/* Header */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f3eee3]/10 pb-5">
        <div className="space-y-1">
          <p className="font-dossier-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a24d]">
            Formal Indictment
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3]">
            Name the Culprit &amp; Cite Decisive Proof
          </h2>
          <p className="text-sm text-[#b9b1a1]">
            Pinpoint the single culprit and only the decisive exhibit(s) that
            disprove their alibi. Wrong accusations incur a −250 pt penalty.
          </p>
        </div>

        <div
          className={`px-3.5 py-2 rounded-xl border text-right ${
            isFinalAttempt
              ? 'bg-[#a83234]/20 border-[#d45153]/55 text-[#f3b6b7]'
              : 'bg-[#0b0d11] border-[#c9a24d]/35 text-[#e2c275]'
          }`}
        >
          <span className="font-dossier-mono text-xs font-bold block">
            {attemptsRemaining} of {playerState.maxAttempts} Left
          </span>
          <span className="font-dossier-mono text-[10px] uppercase tracking-wider">
            {isFinalAttempt ? 'Final Attempt' : 'Attempts Remaining'}
          </span>
        </div>
      </header>

      {/* Step 1: Prime Suspect */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            I. Identify Prime Suspect
          </h3>
          <span className="font-dossier-mono text-[11px] text-[#7b7568]">
            Select 1 suspect
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {publicCase.suspects.map((suspect, idx) => {
            const selected = playerState.selectedSuspectId === suspect.id;
            return (
              <button
                key={suspect.id}
                type="button"
                disabled={isCompleted || submitting}
                aria-pressed={selected}
                onClick={() => onSelectSuspect(selected ? '' : suspect.id)}
                className={`text-left rounded-xl p-3.5 flex items-center gap-3 cursor-pointer transition-all active:scale-[0.99] ${
                  selected
                    ? 'noir-card-gold'
                    : 'noir-paper-inset hover:border-[#c9a24d]/35'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <SuspectPortrait
                  name={suspect.name}
                  index={idx}
                  selected={selected}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial font-bold text-sm text-[#f3eee3] truncate">
                      {suspect.name}
                    </span>
                    {selected && (
                      <span className="font-dossier-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#c9a24d] text-[#090a0d] font-bold shrink-0">
                        Accused
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#c9a24d] truncate">
                    {suspect.role}
                  </p>
                  <p className="text-[11px] text-[#7b7568] truncate mt-0.5">
                    {suspect.alibi}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Decisive Evidence */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            II. Cite Decisive Exhibit(s)
          </h3>
          <span className="font-dossier-mono text-[11px] text-[#7b7568]">
            Exact proof required (avoid selecting all exhibits)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {publicCase.evidence.map((ev) => {
            const checked = playerState.selectedEvidenceIds.includes(ev.id);
            const inspected = playerState.inspectedEvidenceIds.includes(ev.id);
            return (
              <label
                key={ev.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl cursor-pointer transition-all ${
                  checked
                    ? 'noir-card-gold'
                    : 'noir-paper-inset hover:border-[#c9a24d]/35'
                } ${isCompleted || submitting ? 'opacity-60 cursor-not-allowed' : ''}`}
              >
                <input
                  type="checkbox"
                  disabled={isCompleted || submitting}
                  checked={checked}
                  onChange={() => onToggleEvidence(ev.id)}
                  className="mt-1 accent-[#c9a24d] w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="space-y-1 min-w-0">
                  <span className="flex items-center gap-1.5 font-dossier-mono text-[10px] uppercase tracking-wider text-[#c9a24d]">
                    <EvidenceCategoryIcon
                      category={ev.category}
                      className="w-3.5 h-3.5"
                    />
                    <span>{ev.category}</span>
                  </span>
                  <strong className="block font-editorial text-sm text-[#f3eee3]">
                    {ev.title}
                  </strong>
                  <span className="block text-xs text-[#b9b1a1] leading-snug">
                    {inspected
                      ? ev.clueLabel
                      : 'Exhibit not yet examined in Evidence Locker'}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Feedback Message */}
      {feedbackMessage && (
        <div
          role="alert"
          className="rounded-xl bg-[#a83234]/20 border border-[#d45153]/60 px-4 py-3 text-sm text-[#f7c8c9] animate-noir-enter"
        >
          {feedbackMessage}
        </div>
      )}

      {/* Attempt Log */}
      {playerState.attempts.length > 0 && (
        <div className="noir-paper-inset rounded-xl p-4 space-y-2">
          <h4 className="font-dossier-mono text-[11px] font-bold uppercase tracking-widest text-[#7b7568]">
            Prior Submission Record
          </h4>
          <ul className="space-y-1.5 text-xs text-[#b9b1a1]">
            {playerState.attempts.map((a) => {
              const sName =
                publicCase.suspects.find((s) => s.id === a.suspectId)?.name ??
                a.suspectId;
              const evNames = a.evidenceIds
                .map(
                  (id) =>
                    publicCase.evidence.find((e) => e.id === id)?.title ?? id
                )
                .join(', ');
              return (
                <li
                  key={a.attemptNumber}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f3eee3]/6 pb-1.5 last:border-b-0 last:pb-0"
                >
                  <span>
                    Attempt #{a.attemptNumber}: Accused{' '}
                    <strong className="text-[#f3eee3]">{sName}</strong> citing{' '}
                    <em className="text-[#e2c275]">{evNames}</em>
                  </span>
                  <span
                    className={`font-dossier-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      a.correct
                        ? 'bg-[#589678]/20 text-[#7fc4a2]'
                        : 'bg-[#a83234]/25 text-[#f08b8d]'
                    }`}
                  >
                    {a.correct ? 'Confirmed' : 'Rejected'}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Submit Bar */}
      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        {onReviewComparison ? (
          <button
            type="button"
            onClick={onReviewComparison}
            className="px-4 py-2 rounded-lg bg-[#171a23] hover:bg-[#1f2330] border border-[#f3eee3]/12 text-xs font-medium text-[#b9b1a1] cursor-pointer transition-colors"
          >
            ← Review Statements
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          disabled={isCompleted || submitting}
          onClick={onSubmit}
          className="px-6 py-3 rounded-lg bg-[#a83234] hover:bg-[#bd3b3d] active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed text-[#f3eee3] font-semibold text-sm tracking-wide cursor-pointer transition-all border border-[#e2c275]/40 shadow-[0_10px_28px_-10px_rgba(168,50,52,0.75)]"
        >
          {submitting
            ? 'Verifying Against Case File...'
            : isCompleted
              ? 'Case Closed'
              : 'Seal & Submit Accusation'}
        </button>
      </footer>
    </section>
  );
};
