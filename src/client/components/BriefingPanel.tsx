import type { PublicCase } from '../../shared/case';

type BriefingPanelProps = {
  publicCase: PublicCase;
  onContinue: () => void;
};

export const BriefingPanel = ({
  publicCase,
  onContinue,
}: BriefingPanelProps) => {
  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5"
      aria-label="Case briefing"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-amber-400">
            Case #{String(publicCase.caseNumber).padStart(3, '0')} •{' '}
            {publicCase.date}
          </p>
          <h2 className="text-xl font-bold text-slate-100 mt-1">
            {publicCase.title}
          </h2>
          <p className="text-sm text-slate-400">{publicCase.subtitle}</p>
        </div>
        <span className="px-3 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs text-slate-300">
          {publicCase.location}
        </span>
      </div>

      <div className="bg-slate-950/70 border-l-4 border-amber-400 rounded-r-lg p-4 space-y-2">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wide">
          Incident Summary
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          {publicCase.incidentSummary}
        </p>
        <p className="text-xs text-slate-400 pt-1">
          <strong className="text-slate-200">Target / Victim:</strong>{' '}
          {publicCase.victimOrTarget}
        </p>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wide mb-3">
          Verified Timeline
        </h3>
        <ol className="space-y-2">
          {publicCase.timeline.map((event) => (
            <li
              key={event.id}
              className="flex gap-3 bg-slate-950/60 border border-slate-800/80 rounded-lg p-3"
            >
              <span className="font-mono text-sm font-bold text-amber-400 shrink-0">
                {event.time}
              </span>
              <div className="text-sm">
                <p className="text-slate-200">{event.description}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Source: {event.source}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onContinue}
          className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-sm cursor-pointer transition-colors"
        >
          Review Suspects & Statements →
        </button>
      </div>
    </section>
  );
};
