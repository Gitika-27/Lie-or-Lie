import type { CaseStatement, CaseSuspect } from '../../shared/case';

type SuspectsPanelProps = {
  suspects: CaseSuspect[];
  statements: CaseStatement[];
  selectedSuspectId: string | null;
  locked: boolean;
  onSelectSuspect: (suspectId: string) => void;
  onContinue: () => void;
};

export const SuspectsPanel = ({
  suspects,
  statements,
  selectedSuspectId,
  locked,
  onSelectSuspect,
  onContinue,
}: SuspectsPanelProps) => {
  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
      aria-label="Suspect selection"
    >
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-amber-400">
          Suspect Dossiers
        </p>
        <h2 className="text-xl font-bold text-slate-100 mt-1">
          Compare Alibis & Statements
        </h2>
        <p className="text-sm text-slate-400">
          Exactly one suspect is lying about their alibi. Flag your prime suspect
          to test against the evidence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {suspects.map((suspect) => {
          const isSelected = selectedSuspectId === suspect.id;
          const suspectStatements = statements.filter(
            (st) => st.suspectId === suspect.id
          );
          return (
            <article
              key={suspect.id}
              className={`rounded-lg border p-4 space-y-3 transition-colors ${
                isSelected
                  ? 'bg-amber-500/10 border-amber-400'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-slate-100">{suspect.name}</h3>
                  <p className="text-xs text-amber-400 font-medium">
                    {suspect.role}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={locked}
                  aria-pressed={isSelected}
                  onClick={() => onSelectSuspect(suspect.id)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isSelected ? 'Prime Suspect ✓' : 'Select Suspect'}
                </button>
              </div>

              <dl className="space-y-2 text-xs">
                <div>
                  <dt className="uppercase tracking-wider text-slate-500">
                    Motive
                  </dt>
                  <dd className="text-slate-300 mt-0.5">{suspect.motive}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-slate-500">
                    Claimed Alibi
                  </dt>
                  <dd className="text-slate-200 mt-0.5">{suspect.alibi}</dd>
                </div>
                {suspectStatements.map((st) => (
                  <div
                    key={st.id}
                    className="bg-slate-900/90 border border-slate-800 rounded p-2"
                  >
                    <dt className="text-slate-400 font-medium">
                      Statement ({st.timestamp} • {st.topic})
                    </dt>
                    <dd className="italic text-slate-200 mt-0.5">
                      “{st.quote}”
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="uppercase tracking-wider text-slate-500">
                    Demeanor
                  </dt>
                  <dd className="text-slate-400 mt-0.5">{suspect.demeanor}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onContinue}
          className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
        >
          Inspect Evidence Locker →
        </button>
      </div>
    </section>
  );
};
