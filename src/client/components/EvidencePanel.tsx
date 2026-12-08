import type { CaseEvidence } from '../../shared/case';

type EvidencePanelProps = {
  evidence: CaseEvidence[];
  inspectedEvidenceIds: string[];
  selectedEvidenceIds: string[];
  locked: boolean;
  onInspectEvidence: (evidenceId: string) => void;
  onToggleEvidenceSelection: (evidenceId: string) => void;
  onContinue: () => void;
};

export const EvidencePanel = ({
  evidence,
  inspectedEvidenceIds,
  selectedEvidenceIds,
  locked,
  onInspectEvidence,
  onToggleEvidenceSelection,
  onContinue,
}: EvidencePanelProps) => {
  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4"
      aria-label="Evidence inspection"
    >
      <div>
        <p className="text-xs font-bold tracking-widest uppercase text-amber-400">
          Evidence Locker ({inspectedEvidenceIds.length}/{evidence.length}{' '}
          Inspected)
        </p>
        <h2 className="text-xl font-bold text-slate-100 mt-1">
          Inspect Exhibits & Cite Decisive Evidence
        </h2>
        <p className="text-sm text-slate-400">
          Inspect every exhibit to unlock forensic notes (+100 thoroughness bonus
          when solved), then cite the exact decisive exhibit that disproves the
          culprit’s alibi.
        </p>
      </div>

      <div className="space-y-3">
        {evidence.map((item) => {
          const isInspected = inspectedEvidenceIds.includes(item.id);
          const isCited = selectedEvidenceIds.includes(item.id);
          return (
            <article
              key={item.id}
              className={`rounded-lg border p-4 transition-colors ${
                isCited
                  ? 'bg-amber-500/10 border-amber-400'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-slate-800 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-slate-100">{item.title}</h3>
                  <p className="text-xs text-slate-400">{item.summary}</p>
                </div>
                <button
                  type="button"
                  aria-expanded={isInspected}
                  onClick={() => onInspectEvidence(item.id)}
                  className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                >
                  {isInspected ? 'Inspected ✓' : 'Inspect Exhibit'}
                </button>
              </div>

              {isInspected && (
                <div className="mt-3 pt-3 border-t border-slate-800 space-y-3">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                  <div className="bg-slate-900 border-l-4 border-emerald-400 rounded-r-md p-3 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-xs text-emerald-300 uppercase tracking-wide">
                        Clue: {item.clueLabel}
                      </strong>
                      <button
                        type="button"
                        disabled={locked}
                        aria-pressed={isCited}
                        onClick={() => onToggleEvidenceSelection(item.id)}
                        className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                          isCited
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {isCited ? 'Cited as Decisive ✓' : 'Cite as Decisive'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-slate-100">Forensic Note:</strong>{' '}
                      {item.inspectionNote}
                    </p>
                  </div>
                </div>
              )}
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
          Proceed to Accusation →
        </button>
      </div>
    </section>
  );
};
