import { useMemo, useState } from 'react';
import type { PublicCase } from '../../shared/case';
import { MagnifierIcon, SuspectPortrait } from './NoirIcons';

export type StatementComparisonStageProps = {
  publicCase: PublicCase;
  selectedSuspectId: string | null;
  inspectedEvidenceIds: string[];
  selectedEvidenceIds: string[];
  locked: boolean;
  focusedSuspectId?: string | null;
  onSelectSuspect: (suspectId: string) => void;
  onToggleEvidenceSelection: (evidenceId: string) => void;
  onInspectEvidence: (evidenceId: string) => void;
  onProceedToAccusation: () => void;
  onBackToEvidence?: () => void;
};

export const StatementComparisonStage = ({
  publicCase,
  selectedSuspectId,
  inspectedEvidenceIds,
  selectedEvidenceIds,
  locked,
  focusedSuspectId,
  onSelectSuspect,
  onToggleEvidenceSelection,
  onInspectEvidence,
  onProceedToAccusation,
  onBackToEvidence,
}: StatementComparisonStageProps) => {
  const [viewMode, setViewMode] = useState<'pair' | 'all'>('pair');
  const [leftSuspectId, setLeftSuspectId] = useState<string>(
    () =>
      focusedSuspectId ??
      selectedSuspectId ??
      publicCase.suspects[0]?.id ??
      ''
  );
  const [rightSuspectId, setRightSuspectId] = useState<string>(() => {
    const firstId =
      focusedSuspectId ??
      selectedSuspectId ??
      publicCase.suspects[0]?.id ??
      '';
    const alt = publicCase.suspects.find((s) => s.id !== firstId);
    return alt?.id ?? publicCase.suspects[0]?.id ?? '';
  });

  const comparedSuspects = useMemo(() => {
    if (viewMode === 'all') {
      return publicCase.suspects;
    }
    const left = publicCase.suspects.find((s) => s.id === leftSuspectId);
    const right = publicCase.suspects.find((s) => s.id === rightSuspectId);
    const list = [left, right].filter(
      (s): s is NonNullable<typeof s> => s !== undefined
    );
    if (list.length === 0) return publicCase.suspects.slice(0, 2);
    return list;
  }, [publicCase.suspects, viewMode, leftSuspectId, rightSuspectId]);

  const flaggedSuspect = publicCase.suspects.find(
    (s) => s.id === selectedSuspectId
  );

  return (
    <section
      className="noir-card rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-enter"
      aria-label="Suspect statement comparison"
    >
      {/* Header + Mode Switcher */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f3eee3]/10 pb-5">
        <div className="space-y-1">
          <p className="font-dossier-mono text-[11px] uppercase tracking-[0.22em] text-[#c9a24d]">
            Cross-Examination Desk
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3]">
            Compare Statements Against the Record
          </h2>
          <p className="text-sm text-[#b9b1a1]">
            Pit suspect alibis against verified timestamps and forensic clues to
            expose the fabricated story.
          </p>
        </div>

        <div
          className="inline-flex rounded-lg bg-[#0b0d11] p-1 border border-[#f3eee3]/12"
          role="group"
          aria-label="Comparison view mode"
        >
          <button
            type="button"
            onClick={() => setViewMode('pair')}
            className={`px-3 py-1.5 rounded-md font-dossier-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors ${
              viewMode === 'pair'
                ? 'bg-[#c9a24d] text-[#090a0d] font-bold'
                : 'text-[#b9b1a1] hover:text-[#f3eee3]'
            }`}
          >
            Side-by-Side
          </button>
          <button
            type="button"
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 rounded-md font-dossier-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors ${
              viewMode === 'all'
                ? 'bg-[#c9a24d] text-[#090a0d] font-bold'
                : 'text-[#b9b1a1] hover:text-[#f3eee3]'
            }`}
          >
            All ({publicCase.suspects.length})
          </button>
        </div>
      </header>

      {/* Pair Selectors when in Side-by-Side mode */}
      {viewMode === 'pair' && publicCase.suspects.length >= 2 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="noir-paper-inset rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
            <span className="font-dossier-mono text-[11px] uppercase tracking-wider text-[#c9a24d] shrink-0">
              Subject A
            </span>
            <select
              aria-label="Select Subject A to compare"
              value={leftSuspectId}
              onChange={(e) => setLeftSuspectId(e.target.value)}
              className="bg-[#171a23] border border-[#f3eee3]/15 rounded-lg px-2.5 py-1.5 text-xs text-[#f3eee3] w-full max-w-[240px]"
            >
              {publicCase.suspects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.role}
                </option>
              ))}
            </select>
          </label>

          <label className="noir-paper-inset rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3">
            <span className="font-dossier-mono text-[11px] uppercase tracking-wider text-[#c9a24d] shrink-0">
              Subject B
            </span>
            <select
              aria-label="Select Subject B to compare"
              value={rightSuspectId}
              onChange={(e) => setRightSuspectId(e.target.value)}
              className="bg-[#171a23] border border-[#f3eee3]/15 rounded-lg px-2.5 py-1.5 text-xs text-[#f3eee3] w-full max-w-[240px]"
            >
              {publicCase.suspects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.role}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      {/* Statement Comparison Columns */}
      <div
        className={`grid grid-cols-1 ${
          comparedSuspects.length >= 2 ? 'md:grid-cols-2' : ''
        } gap-4`}
      >
        {comparedSuspects.map((suspect) => {
          const suspectIndex = publicCase.suspects.findIndex(
            (s) => s.id === suspect.id
          );
          const isSelected = selectedSuspectId === suspect.id;
          const suspectStatements = publicCase.statements.filter(
            (st) => st.suspectId === suspect.id
          );

          return (
            <article
              key={suspect.id}
              className={`rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-all ${
                isSelected ? 'noir-card-gold' : 'noir-paper-inset'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SuspectPortrait
                      name={suspect.name}
                      index={Math.max(0, suspectIndex)}
                      selected={isSelected}
                    />
                    <div className="min-w-0">
                      <h3 className="font-editorial text-lg font-bold text-[#f3eee3] truncate">
                        {suspect.name}
                      </h3>
                      <p className="text-xs text-[#c9a24d] truncate">
                        {suspect.role}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={locked}
                    aria-pressed={isSelected}
                    onClick={() =>
                      onSelectSuspect(isSelected ? '' : suspect.id)
                    }
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#d45153] text-[#f3eee3]'
                        : 'bg-[#171a23] hover:bg-[#242836] text-[#f3eee3] border border-[#f3eee3]/15'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {isSelected ? 'Flagged Liar ✓' : 'Flag as Liar'}
                  </button>
                </div>

                <div className="rounded-lg bg-[#090a0d]/65 border border-[#f3eee3]/8 p-3 space-y-1">
                  <span className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568] block">
                    Claimed Alibi
                  </span>
                  <p className="text-xs sm:text-sm text-[#f3eee3] leading-relaxed">
                    {suspect.alibi}
                  </p>
                </div>

                {suspectStatements.map((st) => (
                  <blockquote
                    key={st.id}
                    className="rounded-lg bg-[#12141c] border-l-2 border-[#c9a24d] p-3.5 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-dossier-mono text-[10px] uppercase tracking-wider text-[#c9a24d]">
                      <span>{st.topic}</span>
                      <span>Recorded {st.timestamp}</span>
                    </div>
                    <p className="font-editorial italic text-sm text-[#f3eee3] leading-relaxed">
                      “{st.quote}”
                    </p>
                  </blockquote>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      {/* Cross-Reference Pinboard: Verified Timeline vs Forensic Clues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
        <div className="noir-paper-inset rounded-xl p-4 space-y-3">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Verified Timeline Benchmarks
          </h3>
          <ul className="space-y-2">
            {publicCase.timeline.map((ev) => (
              <li
                key={ev.id}
                className="flex items-baseline gap-3 text-xs border-b border-[#f3eee3]/6 pb-2 last:border-b-0 last:pb-0"
              >
                <span className="font-dossier-mono font-bold text-[#e2c275] shrink-0">
                  {ev.time}
                </span>
                <span className="text-[#b9b1a1] leading-snug">
                  {ev.description}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="noir-paper-inset rounded-xl p-4 space-y-3">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Forensic Evidence Clues
          </h3>
          <ul className="space-y-2.5">
            {publicCase.evidence.map((ev) => {
              const isInspected = inspectedEvidenceIds.includes(ev.id);
              const isCited = selectedEvidenceIds.includes(ev.id);
              return (
                <li
                  key={ev.id}
                  className={`rounded-lg p-3 border text-xs transition-colors ${
                    isCited
                      ? 'bg-[#c9a24d]/10 border-[#c9a24d]/50'
                      : 'bg-[#090a0d]/60 border-[#f3eee3]/8'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <strong className="text-[#f3eee3]">{ev.title}</strong>
                    {isInspected ? (
                      <button
                        type="button"
                        disabled={locked}
                        aria-pressed={isCited}
                        onClick={() => onToggleEvidenceSelection(ev.id)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                          isCited
                            ? 'bg-[#c9a24d] text-[#090a0d]'
                            : 'bg-[#171a23] hover:bg-[#232736] text-[#e2c275] border border-[#c9a24d]/35'
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        {isCited ? 'Cited ✓' : 'Cite Proof'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onInspectEvidence(ev.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#171a23] hover:bg-[#232736] text-[#b9b1a1] border border-[#f3eee3]/12 text-[11px] cursor-pointer"
                      >
                        <MagnifierIcon className="w-3 h-3" />
                        <span>Inspect Clue</span>
                      </button>
                    )}
                  </div>
                  {isInspected ? (
                    <p className="text-[#b9b1a1] mt-1.5 leading-relaxed">
                      <span className="text-[#e2c275] font-medium">
                        {ev.clueLabel}:
                      </span>{' '}
                      {ev.inspectionNote}
                    </p>
                  ) : (
                    <p className="text-[#7b7568] mt-1 italic">
                      Exhibit unexamined — inspect to reveal forensic note.
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Working Theory & Proceed CTA */}
      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        <div className="flex flex-wrap items-center gap-3">
          {onBackToEvidence && (
            <button
              type="button"
              onClick={onBackToEvidence}
              className="px-4 py-2 rounded-lg bg-[#171a23] hover:bg-[#1f2330] border border-[#f3eee3]/12 text-xs font-medium text-[#b9b1a1] cursor-pointer transition-colors"
            >
              ← Evidence Locker
            </button>
          )}
          <span className="text-xs text-[#b9b1a1]">
            Theory:{' '}
            <strong className="text-[#e2c275]">
              {flaggedSuspect ? flaggedSuspect.name : 'No suspect flagged'}
            </strong>{' '}
            •{' '}
            <strong className="text-[#e2c275]">
              {selectedEvidenceIds.length}
            </strong>{' '}
            exhibit(s) cited
          </span>
        </div>

        <button
          type="button"
          onClick={onProceedToAccusation}
          className="px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm cursor-pointer transition-all shadow-[0_8px_22px_-8px_rgba(201,162,77,0.45)]"
        >
          Proceed to Final Accusation →
        </button>
      </footer>
    </section>
  );
};
