import type { PlayerStats } from '../../shared/api';
import type { PublicCase } from '../../shared/case';
import { WaxSealEmblem } from './NoirIcons';
import { formatCaseCode } from './noirUtils';

export type OpeningCoverProps = {
  publicCase: PublicCase;
  username: string;
  playerStats: PlayerStats;
  onEnterInvestigation: () => void;
};

export const OpeningCover = ({
  publicCase,
  username,
  playerStats,
  onEnterInvestigation,
}: OpeningCoverProps) => {
  return (
    <section
      aria-label="Case dossier cover"
      className="relative noir-card-gold rounded-2xl p-6 sm:p-10 overflow-hidden animate-noir-curtain"
    >
      <div className="noir-venetian absolute inset-0 opacity-40" />

      {/* Brass corner accents */}
      <span className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t border-l border-[#c9a24d]/50" />
      <span className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t border-r border-[#c9a24d]/50" />
      <span className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#c9a24d]/50" />
      <span className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#c9a24d]/50" />

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
        <div className="flex flex-col items-center gap-3">
          <WaxSealEmblem className="w-16 h-16 drop-shadow-[0_8px_18px_rgba(0,0,0,0.85)]" />
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0b0d11]/90 border border-[#c9a24d]/35 font-dossier-mono text-[11px] uppercase tracking-[0.24em] text-[#c9a24d]">
            <span>{formatCaseCode(publicCase.caseNumber)}</span>
            <span className="text-[#7b7568]">•</span>
            <span>{publicCase.date}</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="font-dossier-mono text-xs uppercase tracking-[0.28em] text-[#7b7568]">
            Department of Logic &amp; Forensics
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-[#f3eee3]">
            {publicCase.title}
          </h1>
          <p className="text-base sm:text-lg text-[#b9b1a1] font-editorial italic max-w-xl mx-auto">
            {publicCase.subtitle}
          </p>
        </div>

        <div className="noir-divider max-w-xs mx-auto" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="noir-paper-inset rounded-xl p-3.5">
            <span className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568] block">
              Jurisdiction
            </span>
            <span className="text-xs sm:text-sm text-[#f3eee3] font-medium mt-1 block">
              {publicCase.location}
            </span>
          </div>
          <div className="noir-paper-inset rounded-xl p-3.5">
            <span className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568] block">
              Subject / Target
            </span>
            <span className="text-xs sm:text-sm text-[#f3eee3] font-medium mt-1 block">
              {publicCase.victimOrTarget}
            </span>
          </div>
          <div className="noir-paper-inset rounded-xl p-3.5">
            <span className="font-dossier-mono text-[10px] uppercase tracking-widest text-[#7b7568] block">
              Lead Investigator
            </span>
            <span className="text-xs sm:text-sm text-[#e2c275] font-medium mt-1 block">
              {username}
              {playerStats.casesSolved > 0
                ? ` (${playerStats.casesSolved} solved)`
                : ''}
            </span>
          </div>
        </div>

        <div className="pt-2 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onEnterInvestigation}
            className="animate-noir-glow inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm tracking-wide cursor-pointer transition-all shadow-[0_12px_30px_-10px_rgba(201,162,77,0.55)]"
          >
            <span>Break the Seal &amp; Open Dossier</span>
            <span aria-hidden="true">→</span>
          </button>
          <p className="font-dossier-mono text-[11px] text-[#7b7568] tracking-wide">
            {publicCase.suspects.length} suspects • {publicCase.evidence.length}{' '}
            exhibits • {publicCase.timeline.length} verified timestamps
          </p>
        </div>
      </div>
    </section>
  );
};
