import type { PublicCase } from '../../shared/case';
import { formatCaseCode } from './noirUtils';

export type CaseIntroStageProps = {
  publicCase: PublicCase;
  onProceedToSuspects: () => void;
  onOpenOpeningCover?: () => void;
};

export const CaseIntroStage = ({
  publicCase,
  onProceedToSuspects,
  onOpenOpeningCover,
}: CaseIntroStageProps) => {
  return (
    <section
      className="noir-card rounded-2xl p-5 sm:p-7 space-y-6 animate-noir-enter"
      aria-label="Case introduction"
    >
      {/* Masthead */}
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#f3eee3]/10 pb-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 font-dossier-mono text-[11px] uppercase tracking-[0.2em] text-[#c9a24d]">
            <span>{formatCaseCode(publicCase.caseNumber)}</span>
            <span className="text-[#7b7568]">•</span>
            <span>{publicCase.date}</span>
            <span className="text-[#7b7568]">•</span>
            <span className="text-[#b9b1a1]">Active Briefing</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#f3eee3] tracking-tight">
            {publicCase.title}
          </h2>
          <p className="text-sm sm:text-base text-[#b9b1a1] italic font-editorial">
            {publicCase.subtitle}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0b0d11] border border-[#c9a24d]/30 text-xs text-[#f3eee3]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a24d]" />
            {publicCase.location}
          </span>
          {onOpenOpeningCover && (
            <button
              type="button"
              onClick={onOpenOpeningCover}
              className="font-dossier-mono text-[11px] uppercase tracking-wider text-[#7b7568] hover:text-[#e2c275] cursor-pointer transition-colors"
            >
              View Case Cover
            </button>
          )}
        </div>
      </header>

      {/* Incident Dossier Memorandum */}
      <div className="noir-paper-inset border-l-2 border-l-[#c9a24d] rounded-r-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c9a24d]">
            Incident Memorandum
          </h3>
          <span className="font-dossier-mono text-[11px] text-[#7b7568]">
            CLASSIFIED BRIEF
          </span>
        </div>
        <p className="text-sm sm:text-[15px] text-[#f3eee3]/90 leading-relaxed">
          {publicCase.incidentSummary}
        </p>
        <div className="pt-2 border-t border-[#f3eee3]/10 flex flex-wrap items-baseline gap-2 text-xs">
          <span className="font-dossier-mono uppercase tracking-wider text-[#7b7568]">
            Subject / Target:
          </span>
          <span className="text-[#e2c275] font-medium">
            {publicCase.victimOrTarget}
          </span>
        </div>
      </div>

      {/* Verified Chronology */}
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-dossier-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#b9b1a1]">
            Verified Forensic Timeline
          </h3>
          <span className="font-dossier-mono text-[11px] text-[#7b7568]">
            {publicCase.timeline.length} Corroborated Events
          </span>
        </div>

        <ol className="relative space-y-3 pl-5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#c9a24d]/60 before:via-[#c9a24d]/25 before:to-transparent">
          {publicCase.timeline.map((event) => (
            <li
              key={event.id}
              className="relative group noir-paper-inset hover:border-[#c9a24d]/35 rounded-xl p-3.5 transition-colors"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[18px] top-4 w-2.5 h-2.5 rounded-full bg-[#101218] border-2 border-[#c9a24d] group-hover:bg-[#c9a24d] transition-colors"
              />
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-4">
                <span className="font-dossier-mono text-sm font-bold text-[#e2c275] shrink-0 tracking-wider">
                  {event.time}
                </span>
                <div className="space-y-1 flex-1">
                  <p className="text-sm text-[#f3eee3] leading-snug">
                    {event.description}
                  </p>
                  <p className="font-dossier-mono text-[11px] text-[#7b7568]">
                    Verified by: {event.source}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Stage CTA */}
      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#f3eee3]/10">
        <p className="text-xs text-[#7b7568]">
          Next: Review {publicCase.suspects.length} suspect dossiers and claimed
          alibis.
        </p>
        <button
          type="button"
          onClick={onProceedToSuspects}
          className="px-5 py-2.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm cursor-pointer transition-all shadow-[0_8px_22px_-8px_rgba(201,162,77,0.45)]"
        >
          Examine Suspect Dossiers →
        </button>
      </footer>
    </section>
  );
};
