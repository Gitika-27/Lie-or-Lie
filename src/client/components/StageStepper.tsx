import type { InvestigationStage } from '../../shared/case';

type StageStepperProps = {
  currentStage: InvestigationStage;
  isCompleted: boolean;
  onSelectStage: (stage: InvestigationStage) => void;
};

const STAGES: { id: InvestigationStage; label: string; step: number }[] = [
  { id: 'briefing', label: 'Briefing', step: 1 },
  { id: 'suspects', label: 'Suspects', step: 2 },
  { id: 'evidence', label: 'Evidence', step: 3 },
  { id: 'accusation', label: 'Accuse', step: 4 },
  { id: 'verdict', label: 'Verdict', step: 5 },
];

export const StageStepper = ({
  currentStage,
  isCompleted,
  onSelectStage,
}: StageStepperProps) => {
  return (
    <nav
      className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4"
      aria-label="Investigation stages"
    >
      {STAGES.map((stage) => {
        const disabled = stage.id === 'verdict' && !isCompleted;
        const active = currentStage === stage.id;
        return (
          <button
            key={stage.id}
            type="button"
            disabled={disabled}
            aria-current={active ? 'step' : undefined}
            onClick={() => onSelectStage(stage.id)}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-semibold transition-colors ${
              active
                ? 'bg-amber-500/15 border-amber-400 text-amber-300'
                : disabled
                  ? 'bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500 cursor-pointer'
            }`}
          >
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-xs">
              {stage.step}
            </span>
            <span>{stage.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
