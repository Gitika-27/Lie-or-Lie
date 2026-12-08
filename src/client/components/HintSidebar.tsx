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
      {/* Field Notebook */}
      <div className="noir-card rounded-2xl p-4 sm:p-5 space-y-3 text-xs">
        <div className="flex items-center justify-between border-b border-[#f3eee3]/10 pb-2.5">
          <h3 className="font-dossier-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c9a24d]">
            Field Notebook
          </h3>
          <span className="font-dossier-mono text-[10px] text-[#7b7568]">
            {playerState.inspectedEvidenceIds.length}/
            {publicCase.evidence.length} Exhibits
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="noir-paper-inset rounded-lg p-2.5">
            <span className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#7b7568] block">
              Prime Suspect
            </span>
            <span
              className={`text-xs font-medium mt-0.5 block ${
                selectedSuspect ? 'text-[#e2c275]' : 'text-[#7b7568] italic'
              }`}
            >
              {selectedSuspect ? selectedSuspect.name : 'None flagged yet'}
            </span>
          </div>

          <div className="noir-paper-inset rounded-lg p-2.5">
            <span className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#7b7568] block">
              Cited Proof
            </span>
            <span
              className={`text-xs font-medium mt-0.5 block ${
                selectedEvidenceNames.length > 0
                  ? 'text-[#f3eee3]'
                  : 'text-[#7b7568] italic'
              }`}
            >
              {selectedEvidenceNames.length > 0
                ? selectedEvidenceNames.join(', ')
                : 'No exhibits cited'}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-[#f3eee3]/10 flex items-center justify-between font-dossier-mono text-[11px] text-[#b9b1a1]">
          <span>
            Solved:{' '}
            <strong className="text-[#f3eee3]">
              {playerStats.casesSolved}
            </strong>
          </span>
          <span>
            Streak:{' '}
            <strong className="text-[#e2c275]">
              {playerStats.currentStreak}
            </strong>
          </span>
        </div>
      </div>

      {/* Informant Hints */}
      <div
        className="noir-card rounded-2xl p-4 sm:p-5 space-y-3"
        aria-label="Detective hints"
      >
        <div className="border-b border-[#f3eee3]/10 pb-2.5">
          <h3 className="font-dossier-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c9a24d]">
            Informant Leads
          </h3>
          <p className="text-[11px] text-[#7b7568] mt-0.5">
            Unsealing a lead deducts points from your case score.
          </p>
        </div>

        <div className="space-y-2.5">
          {publicCase.hints.map((hint) => {
            const revealed = playerState.revealedHints.find(
              (r) => r.index === hint.index
            );
            return (
              <div
                key={hint.index}
                className="noir-paper-inset rounded-xl p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-xs text-[#f3eee3] leading-snug">
                    Lead {hint.index + 1}: {hint.title}
                  </strong>
                  {revealed ? (
                    <span className="font-dossier-mono text-[10px] font-bold text-[#f08b8d] shrink-0">
                      -{revealed.penalty}
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onUnlockHint(hint.index)}
                      className="shrink-0 px-2.5 py-1 rounded-md bg-[#171a23] hover:bg-[#242838] border border-[#c9a24d]/35 text-[11px] font-dossier-mono font-semibold text-[#e2c275] cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      -{hint.penalty} pts
                    </button>
                  )}
                </div>
                {revealed && (
                  <p className="text-xs text-[#b9b1a1] leading-relaxed border-t border-[#f3eee3]/8 pt-2">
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
