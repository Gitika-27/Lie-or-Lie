import { useMemo, useState } from 'react';
import type { CaseEvidence, EvidenceCategory } from '../../shared/case';
import { EvidenceCategoryIcon, MagnifierIcon } from './NoirIcons';
import { getCategoryLabel } from './noirUtils';

export type EvidenceBoardStageProps = {
  evidence: CaseEvidence[];
  inspectedEvidenceIds: string[];
  selectedEvidenceIds: string[];
  locked: boolean;
  onInspectEvidence: (evidenceId: string) => void;
  onToggleEvidenceSelection: (evidenceId: string) => void;
  onContinueToComparison: () => void;
};

type CategoryFilter = 'all' | EvidenceCategory;

export const EvidenceBoardStage = ({
  evidence,
  inspectedEvidenceIds,
  selectedEvidenceIds,
  locked,
  onInspectEvidence,
  onToggleEvidenceSelection,
  onContinueToComparison,
}: EvidenceBoardStageProps) => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [activeExhibitId, setActiveExhibitId] = useState<string | null>(
    () => evidence[0]?.id ?? null
  );

  const availableCategories = useMemo(() => {
    const set = new Set<EvidenceCategory>(evidence.map((e) => e.category));
    return Array.from(set);
  }, [evidence]);

  const filteredEvidence = useMemo(() => {
    if (categoryFilter === 'all') return evidence;
    return evidence.filter((item) => item.category === categoryFilter);
  }, [evidence, categoryFilter]);

  const activeExhibit = useMemo(() => {
    const current =
      evidence.find((e) => e.id === activeExhibitId) ?? filteredEvidence[0] ?? evidence[0];
    return current ?? null;
  }, [evidence, filteredEvidence, activeExhibitId]);

  const inspectedCount = inspectedEvidenceIds.length;
  const totalCount = evidence.length;
  const allInspected = totalCount > 0 && inspectedCount >= totalCount;
  const progressPct = totalCount > 0 ? Math.round((inspectedCount / totalCount) * 100) : 0;

  const handleExamineExhibit = (id: string) => {
    setActiveExhibitId(id);
    onInspectEvidence(id);
  };

  return (
    <section
      className="noir-card rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-enter"
      aria-label="Evidence investigation"
    >
      {/* Header + Thoroughness Progress */}
      <header className="space-y-4 border-b border-[#f3eee3]/10 pb-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="font-dossier-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a24d]">
              Forensic Evidence Locker
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3]">
              Inspect Exhibits &amp; Pin Decisive Proof
            </h2>
            <p className="text-sm text-[#b9b1a1]">
              Examine every exhibit to unlock forensic notes (+100 thoroughness
              bonus when solved), then cite the exact contradiction.
            </p>
          </div>

          <div
            className={`px-3.5 py-2 rounded-xl border text-right ${
              allInspected
                ? 'bg-[#589678]/15 border-[#589678]/50 text-[#7fc4a2]'
                : 'bg-[#0b0d11] border-[#f3eee3]/12 text-[#b9b1a1]'
            }`}
          >
            <span className="font-dossier-mono text-xs font-bold block">
              {inspectedCount}/{totalCount} Examined
            </span>
            <span className="font-dossier-mono text-[10px] uppercase tracking-wider">
              {allInspected ? '+100 Bonus Armed' : 'Inspect All for +100'}
            </span>
          </div>
        </div>

        {/* Thoroughness Bar */}
        <div className="h-1.5 w-full rounded-full bg-[#0b0d11] overflow-hidden border border-[#f3eee3]/8">
          <div
            className="h-full bg-gradient-to-r from-[#c9a24d] to-[#e2c275] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter evidence by category"
        >
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1 rounded-full font-dossier-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors ${
              categoryFilter === 'all'
                ? 'bg-[#c9a24d] text-[#090a0d] font-bold'
                : 'bg-[#0b0d11] text-[#b9b1a1] border border-[#f3eee3]/10 hover:border-[#c9a24d]/40'
            }`}
          >
            All ({evidence.length})
          </button>
          {availableCategories.map((cat) => {
            const count = evidence.filter((e) => e.category === cat).length;
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-dossier-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#c9a24d] text-[#090a0d] font-bold'
                    : 'bg-[#0b0d11] text-[#b9b1a1] border border-[#f3eee3]/10 hover:border-[#c9a24d]/40'
                }`}
              >
                <EvidenceCategoryIcon category={cat} className="w-3.5 h-3.5" />
                <span>
                  {cat} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Interactive Split Investigation Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-4 items-start">
        {/* Left: Exhibit Tray */}
        <div className="space-y-2.5">
          {filteredEvidence.map((item, idx) => {
            const isInspected = inspectedEvidenceIds.includes(item.id);
            const isCited = selectedEvidenceIds.includes(item.id);
            const isFocused = activeExhibit?.id === item.id;

            return (
              <article
                key={item.id}
                className={`rounded-xl p-4 transition-all ${
                  isCited
                    ? 'noir-card-gold'
                    : isFocused
                      ? 'bg-[#181b25] border border-[#c9a24d]/45'
                      : 'noir-paper-inset hover:border-[#f3eee3]/22'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#171a23] border border-[#f3eee3]/10 font-dossier-mono text-[10px] uppercase tracking-wider text-[#c9a24d]">
                        <EvidenceCategoryIcon
                          category={item.category}
                          className="w-3 h-3"
                        />
                        EX-0{idx + 1} • {item.category}
                      </span>
                      {isCited && (
                        <span className="px-2 py-0.5 rounded bg-[#c9a24d] text-[#090a0d] font-dossier-mono text-[10px] font-bold uppercase tracking-wider">
                          Cited
                        </span>
                      )}
                      {!isCited && isInspected && (
                        <span className="px-2 py-0.5 rounded bg-[#589678]/20 text-[#7fc4a2] font-dossier-mono text-[10px] uppercase tracking-wider">
                          Examined ✓
                        </span>
                      )}
                    </div>
                    <h3 className="font-editorial text-base font-bold text-[#f3eee3]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#b9b1a1] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#f3eee3]/8 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    aria-expanded={isInspected && isFocused}
                    onClick={() => handleExamineExhibit(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      isFocused && isInspected
                        ? 'bg-[#c9a24d]/15 text-[#e2c275] border border-[#c9a24d]/40'
                        : 'bg-[#171a23] hover:bg-[#212533] text-[#f3eee3] border border-[#f3eee3]/12'
                    }`}
                  >
                    <MagnifierIcon className="w-3.5 h-3.5" />
                    <span>
                      {isInspected ? 'View Forensic Bench' : 'Inspect Exhibit'}
                    </span>
                  </button>

                  {isInspected && (
                    <button
                      type="button"
                      disabled={locked}
                      aria-pressed={isCited}
                      onClick={() => onToggleEvidenceSelection(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                        isCited
                          ? 'bg-[#c9a24d] text-[#090a0d]'
                          : 'bg-[#0b0d11] hover:bg-[#171a23] text-[#e2c275] border border-[#c9a24d]/35'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {isCited ? 'Cited ✓' : 'Cite as Proof'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Right: Forensic Loupe Inspection Bench */}
        <aside
          aria-label="Forensic examination bench"
          className="noir-paper-inset rounded-xl p-5 border border-[#c9a24d]/25 lg:sticky lg:top-4 space-y-4"
        >
          {activeExhibit ? (
            (() => {
              const isBenchInspected = inspectedEvidenceIds.includes(
                activeExhibit.id
              );
              const isBenchCited = selectedEvidenceIds.includes(
                activeExhibit.id
              );
              return (
                <>
                  <div className="flex items-start justify-between gap-3 border-b border-[#f3eee3]/10 pb-3">
                    <div>
                      <span className="font-dossier-mono text-[10px] uppercase tracking-[0.2em] text-[#c9a24d]">
                        {getCategoryLabel(activeExhibit.category)}
                      </span>
                      <h3 className="font-editorial text-xl font-bold text-[#f3eee3] mt-0.5">
                        {activeExhibit.title}
                      </h3>
                    </div>
                    <EvidenceCategoryIcon
                      category={activeExhibit.category}
                      className="w-5 h-5 text-[#c9a24d] shrink-0 mt-1"
                    />
                  </div>

                  {!isBenchInspected ? (
                    <div className="py-8 text-center space-y-4">
                      <p className="text-sm text-[#b9b1a1] max-w-sm mx-auto leading-relaxed">
                        {activeExhibit.summary}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleExamineExhibit(activeExhibit.id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] text-[#090a0d] font-semibold text-xs uppercase tracking-wider cursor-pointer transition-colors"
                      >
                        <MagnifierIcon className="w-4 h-4" />
                        <span>Unseal &amp; Run Forensic Analysis</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-noir-enter">
                      <div className="space-y-1.5">
                        <span className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568]">
                          Exhibit Transcript / Findings
                        </span>
                        <p className="text-sm text-[#f3eee3]/92 leading-relaxed">
                          {activeExhibit.detail}
                        </p>
                      </div>

                      <div className="rounded-xl bg-[#101218] border-l-2 border-l-[#c9a24d] border border-[#c9a24d]/25 p-4 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-dossier-mono text-[11px] font-bold uppercase tracking-wider text-[#e2c275]">
                            Key Clue: {activeExhibit.clueLabel}
                          </span>
                        </div>
                        <p className="text-xs text-[#b9b1a1] leading-relaxed">
                          <strong className="text-[#f3eee3]">
                            Forensic Note:
                          </strong>{' '}
                          {activeExhibit.inspectionNote}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <span className="font-dossier-mono text-[11px] text-[#7b7568]">
                          {isBenchCited
                            ? 'Marked as decisive proof in indictment'
                            : 'Does this shatter a suspect’s alibi?'}
                        </span>
                        <button
                          type="button"
                          disabled={locked}
                          aria-pressed={isBenchCited}
                          onClick={() =>
                            onToggleEvidenceSelection(activeExhibit.id)
                          }
                          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all active:scale-[0.98] ${
                            isBenchCited
                              ? 'bg-[#c9a24d] text-[#090a0d] shadow-[0_6px_18px_-6px_rgba(201,162,77,0.6)]'
                              : 'bg-[#171a23] hover:bg-[#232838] text-[#e2c275] border border-[#c9a24d]/45'
                          } disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                          {isBenchCited
                            ? 'Cited as Decisive ✓'
                            : 'Cite as Decisive Evidence'}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              );
            })()
          ) : (
            <p className="text-sm text-[#7b7568]">No exhibit selected.</p>
          )}
        </aside>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        <p className="text-xs text-[#7b7568]">
          Cited exhibits:{' '}
          <strong className="text-[#e2c275]">
            {selectedEvidenceIds.length}
          </strong>{' '}
          selected
        </p>
        <button
          type="button"
          onClick={onContinueToComparison}
          className="px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm cursor-pointer transition-all shadow-[0_8px_22px_-8px_rgba(201,162,77,0.45)]"
        >
          Cross-Examine Statements →
        </button>
      </footer>
    </section>
  );
};
