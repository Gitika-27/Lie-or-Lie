import type { PlayerCaseState, PlayerStats } from '../../shared/api';
import type { PublicCase } from '../../shared/case';

type HintSidebarProps = {
  publicCase: PublicCase;
  playerState: PlayerCaseState;
  playerStats: PlayerStats;
  disabled: boolean;
  onUnlockHint: (hintIndex: number) => void;
};

export const HintSidebar = ({
  publicCase,
  playerState,
  playerStats,
  disabled,
  onUnlockHint,
}: HintSidebarProps) => {
  const selectedSuspect = publicCase.suspects.find(
    (s) => s.id === playerState.selectedSuspectId
  );
  const selectedEvidenceNames = playerState.selectedEvidenceIds.map(
    (id) => publicCase.evidence.find((e) => e.id === id)?.title ?? id
  );

  return (
    <aside className="space-y-4">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2 text-xs">
        <h3 className="text-sm font-bold text-slate-100">Detective Notebook</h3>
        <p className="text-slate-300">
          <strong className="text-slate-400">Suspect:</strong>{' '}
          {selectedSuspect ? selectedSuspect.name : 'None selected'}
        </p>
        <p className="text-slate-300">
          <strong className="text-slate-400">Cited Evidence:</strong>{' '}
          {selectedEvidenceNames.length > 0
            ? selectedEvidenceNames.join(', ')
            : 'None cited'}
        </p>
        <p className="text-slate-400 pt-1 border-t border-slate-800">
          Career: <strong className="text-slate-200">{playerStats.casesSolved}</strong>{' '}
          solved • Streak:{' '}
          <strong className="text-amber-300">{playerStats.currentStreak}</strong>
        </p>
      </div>

      <div
        className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3"
        aria-label="Detective hints"
      >
        <div>
          <h3 className="text-sm font-bold text-slate-100">Case Hints</h3>
          <p className="text-xs text-slate-400">
            Revealing a hint deducts points from your score
          </p>
        </div>
        <div className="space-y-2">
          {publicCase.hints.map((hint) => {
            const revealed = playerState.revealedHints.find(
              (r) => r.index === hint.index
            );
            return (
              <div
                key={hint.index}
                className="bg-slate-950/70 border border-slate-800 rounded-lg p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-xs text-slate-200">
                    Hint {hint.index + 1}: {hint.title}
                  </strong>
                  {revealed ? (
                    <span className="text-xs font-bold text-rose-400">
                      -{revealed.penalty} pts
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onUnlockHint(hint.index)}
                      className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-amber-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Reveal (-{hint.penalty})
                    </button>
                  )}
                </div>
                {revealed && (
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {revealed.text}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
