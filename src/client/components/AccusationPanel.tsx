import type { PlayerCaseState } from '../../shared/api';
import type { PublicCase } from '../../shared/case';

type AccusationPanelProps = {
  publicCase: PublicCase;
  playerState: PlayerCaseState;
  submitting: boolean;
  feedbackMessage: string | null;
  onSelectSuspect: (suspectId: string) => void;
  onToggleEvidence: (evidenceId: string) => void;
  onSubmit: () => void;
};

export const AccusationPanel = ({
  publicCase,
  playerState,
  submitting,
  feedbackMessage,
  onSelectSuspect,
  onToggleEvidence,
  onSubmit,
}: AccusationPanelProps) => {
  const attemptsRemaining = Math.max(
    0,
    playerState.maxAttempts - playerState.attempts.length
  );
  const isCompleted = playerState.solved || playerState.lockedOut;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
      aria-label="Final accusation"
    >
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-amber-400">
          Formal Accusation • {attemptsRemaining} of {playerState.maxAttempts}{' '}
          Attempts Left
        </p>
        <h2 className="text-xl font-bold text-slate-100 mt-1">
          Name the Culprit & Cite Decisive Evidence
        </h2>
        <p className="text-sm text-slate-400">
          Select the single guilty suspect and the exact decisive exhibit(s)
          that prove the contradiction. Wrong accusations cost 250 points.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="suspect-select"
            className="block text-sm font-semibold text-slate-200 mb-1.5"
          >
            1. Prime Suspect
          </label>
          <select
            id="suspect-select"
            disabled={isCompleted || submitting}
            value={playerState.selectedSuspectId ?? ''}
            onChange={(e) => onSelectSuspect(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100"
          >
            <option value="">— Select Suspect —</option>
            {publicCase.suspects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.role})
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="block text-sm font-semibold text-slate-200 mb-1.5">
            2. Decisive Evidence (select exact proof)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {publicCase.evidence.map((ev) => {
              const checked = playerState.selectedEvidenceIds.includes(ev.id);
              return (
                <label
                  key={ev.id}
                  className={`flex items-start gap-2.5 p-3 rounded-lg border cursor-pointer text-xs transition-colors ${
                    checked
                      ? 'bg-amber-500/15 border-amber-400 text-slate-100'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    disabled={isCompleted || submitting}
                    checked={checked}
                    onChange={() => onToggleEvidence(ev.id)}
                    className="mt-0.5 accent-amber-400"
                  />
                  <span>
                    <strong className="block text-slate-100">{ev.title}</strong>
                    <span className="text-slate-400">{ev.clueLabel}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {feedbackMessage && (
        <div
          role="alert"
          className="bg-rose-500/15 border border-rose-500/60 text-rose-200 rounded-lg p-3 text-sm"
        >
          {feedbackMessage}
        </div>
      )}

      {playerState.attempts.length > 0 && (
        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Submitted Attempts
          </h4>
          <ul className="space-y-1 text-xs text-slate-300">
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
                <li key={a.attemptNumber}>
                  Attempt #{a.attemptNumber}: Accused <strong>{sName}</strong>{' '}
                  citing <em>{evNames}</em> —{' '}
                  <span
                    className={
                      a.correct ? 'text-emerald-400 font-bold' : 'text-rose-400'
                    }
                  >
                    {a.correct ? 'CONFIRMED' : 'REJECTED'}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="flex justify-end pt-2">
        <button
          type="button"
          disabled={isCompleted || submitting}
          onClick={onSubmit}
          className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
        >
          {submitting
            ? 'Verifying Accusation...'
            : isCompleted
              ? 'Case Closed'
              : 'Submit Formal Accusation'}
        </button>
      </div>
    </section>
  );
};
