import type { CaseStatement, CaseSuspect } from '../../shared/case';
import { SuspectPortrait } from './NoirIcons';

export type SuspectProfilesStageProps = {
  suspects: CaseSuspect[];
  statements: CaseStatement[];
  selectedSuspectId: string | null;
  locked: boolean;
  onSelectSuspect: (suspectId: string) => void;
  onInspectSuspectStatement?: (suspectId: string) => void;
  onContinueToEvidence: () => void;
  onBackToBriefing?: () => void;
};

export const SuspectProfilesStage = ({
  suspects,
  statements,
  selectedSuspectId,
  locked,
  onSelectSuspect,
  onInspectSuspectStatement,
  onContinueToEvidence,
  onBackToBriefing,
}: SuspectProfilesStageProps) => {
  const gridColsClass =
    suspects.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2';

  return (
    <section
      className="noir-card rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-enter"
      aria-label="Suspect dossiers"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-[#f3eee3]/10 pb-4">
        <div className="space-y-1">
          <p className="font-dossier-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a24d]">
            Persons of Interest • {suspects.length} Dossiers
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3]">
            Suspect Dossiers
          </h2>
          <p className="text-sm text-[#b9b1a1]">
            One suspect’s alibi conceals a fatal contradiction. Flag your prime
            suspect to track your working theory.
          </p>
        </div>

        {selectedSuspectId && (
          <div className="px-3 py-1.5 rounded-lg bg-[#c9a24d]/12 border border-[#c9a24d]/40 text-xs text-[#e2c275] font-dossier-mono">
            Prime Suspect Flagged
          </div>
        )}
      </header>

      <div className={`grid ${gridColsClass} gap-4`}>
        {suspects.map((suspect, idx) => {
          const isSelected = selectedSuspectId === suspect.id;
          const suspectStatements = statements.filter(
            (st) => st.suspectId === suspect.id
          );

          return (
            <article
              key={suspect.id}
              className={`relative rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all duration-200 ${
                isSelected
                  ? 'noir-card-gold'
                  : 'noir-paper-inset hover:border-[#c9a24d]/30'
              }`}
            >
              <div className="space-y-4">
                {/* Dossier Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SuspectPortrait
                      name={suspect.name}
                      index={idx}
                      selected={isSelected}
                    />
                    <div className="min-w-0">
                      <span className="font-dossier-mono text-[10px] uppercase tracking-[0.18em] text-[#7b7568] block">
                        File 0{idx + 1}
                      </span>
                      <h3 className="font-editorial text-lg font-bold text-[#f3eee3] truncate">
                        {suspect.name}
                      </h3>
                      <p className="text-xs font-medium text-[#c9a24d] truncate">
                        {suspect.role}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={locked}
                    aria-pressed={isSelected}
                    onClick={() => onSelectSuspect(isSelected ? '' : suspect.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all active:scale-[0.98] ${
                      isSelected
                        ? 'bg-[#c9a24d] text-[#090a0d] shadow-[0_4px_14px_-4px_rgba(201,162,77,0.6)]'
                        : 'bg-[#171a23] hover:bg-[#202431] text-[#f3eee3] border border-[#f3eee3]/15 hover:border-[#c9a24d]/45'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSelected ? 'Prime Suspect ✓' : 'Flag Suspect'}
                  </button>
                </div>

                {/* Dossier Details */}
                <dl className="space-y-3 text-xs">
                  <div className="rounded-lg bg-[#090a0d]/60 border border-[#f3eee3]/7 p-3">
                    <dt className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568]">
                      Claimed Alibi
                    </dt>
                    <dd className="text-[#f3eee3] mt-1 leading-relaxed">
                      {suspect.alibi}
                    </dd>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 px-1">
                    <div>
                      <dt className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568]">
                        Potential Motive
                      </dt>
                      <dd className="text-[#b9b1a1] mt-0.5 leading-relaxed">
                        {suspect.motive}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568]">
                        Interrogation Demeanor
                      </dt>
                      <dd className="text-[#b9b1a1] mt-0.5 italic">
                        {suspect.demeanor}
                      </dd>
                    </div>
                  </div>

                  {suspectStatements.map((st) => (
                    <div
                      key={st.id}
                      className="border-l-2 border-[#c9a24d]/50 pl-3 py-1 space-y-1"
                    >
                      <dt className="font-dossier-mono text-[10px] uppercase tracking-wider text-[#c9a24d]">
                        On Record • {st.timestamp} • {st.topic}
                      </dt>
                      <dd className="font-editorial italic text-[13px] text-[#f3eee3]/90 leading-relaxed">
                        “{st.quote}”
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {onInspectSuspectStatement && (
                <div className="pt-2 border-t border-[#f3eee3]/8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onInspectSuspectStatement(suspect.id)}
                    className="font-dossier-mono text-[11px] uppercase tracking-wider text-[#b9b1a1] hover:text-[#e2c275] cursor-pointer transition-colors"
                  >
                    Compare Statement →
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        {onBackToBriefing ? (
          <button
            type="button"
            onClick={onBackToBriefing}
            className="px-4 py-2 rounded-lg bg-[#171a23] hover:bg-[#1f2330] border border-[#f3eee3]/12 text-xs font-medium text-[#b9b1a1] cursor-pointer transition-colors"
          >
            ← Case Brief
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={onContinueToEvidence}
          className="px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm cursor-pointer transition-all shadow-[0_8px_22px_-8px_rgba(201,162,77,0.45)]"
        >
          Inspect Evidence Locker →
        </button>
      </footer>
    </section>
  );
};
