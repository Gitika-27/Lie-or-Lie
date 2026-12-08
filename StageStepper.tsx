export type UiStageKey =
  | 'briefing'
  | 'suspects'
  | 'evidence'
  | 'comparison'
  | 'accusation'
  | 'verdict'
  | 'results';

type StageStepperProps = {
  activeStage: UiStageKey;
  isCompleted: boolean;
  onSelectStage: (stage: UiStageKey) => void;
};

const STAGES: { id: UiStageKey; label: string; step: number }[] = [
  { id: 'briefing', label: 'Brief', step: 1 },
  { id: 'suspects', label: 'Suspects', step: 2 },
  { id: 'evidence', label: 'Evidence', step: 3 },
  { id: 'comparison', label: 'Compare', step: 4 },
  { id: 'accusation', label: 'Accuse', step: 5 },
  { id: 'verdict', label: 'Verdict', step: 6 },
  { id: 'results', label: 'Score', step: 7 },
];

export const StageStepper = ({
  activeStage,
  isCompleted,
  onSelectStage,
}: StageStepperProps) => {
  return (
    <nav
      className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-5"
      aria-label="Investigation stages"
    >
      {STAGES.map((stage) => {
        const requiresCompletion =
          stage.id === 'verdict' || stage.id === 'results';
        const disabled = requiresCompletion && !isCompleted;
        const active = activeStage === stage.id;
        return (
          <button
            key={stage.id}
            type="button"
            disabled={disabled}
            aria-current={active ? 'step' : undefined}
            onClick={() => onSelectStage(stage.id)}
            className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all ${
              active
                ? 'bg-[#c9a24d]/15 border-[#c9a24d] text-[#e2c275] shadow-[0_6px_18px_-8px_rgba(201,162,77,0.45)]'
                : disabled
                  ? 'bg-[#0b0d11]/50 border-[#f3eee3]/5 text-[#7b7568]/50 cursor-not-allowed'
                  : 'bg-[#101218]/90 border-[#f3eee3]/10 text-[#b9b1a1] hover:border-[#c9a24d]/40 hover:text-[#f3eee3] cursor-pointer'
            }`}
          >
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-full font-dossier-mono text-[10px] ${
                active
                  ? 'bg-[#c9a24d] text-[#090a0d] font-bold'
                  : 'bg-[#171a23] text-[#b9b1a1]'
              }`}
            >
              {stage.step}
            </span>
            <span className="tracking-wide">{stage.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
