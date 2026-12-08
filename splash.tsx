import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { WaxSealEmblem } from './components/NoirIcons';

export const Splash = () => {
  const detectiveName = context.username ?? 'Detective';

  return (
    <div className="noir-backdrop min-h-screen flex flex-col justify-center items-center p-5 overflow-hidden select-none">
      <div className="noir-venetian absolute inset-0 opacity-60" />
      <div className="noir-grain-overlay absolute inset-0" />

      <div className="relative z-10 w-full max-w-lg noir-card-gold rounded-2xl p-6 sm:p-8 text-center animate-noir-curtain">
        {/* Corner brass brackets */}
        <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-[#c9a24d]/60" />
        <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t border-r border-[#c9a24d]/60" />
        <span className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#c9a24d]/60" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#c9a24d]/60" />

        <div className="flex justify-center mb-3">
          <WaxSealEmblem className="w-14 h-14 drop-shadow-[0_6px_14px_rgba(0,0,0,0.8)]" />
        </div>

        <p className="font-dossier-mono text-[11px] tracking-[0.26em] uppercase text-[#c9a24d]">
          Confidential Daily Dossier
        </p>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-wide text-[#f3eee3] mt-2">
          The Perfect Lie
        </h1>

        <div className="noir-divider my-4 mx-auto max-w-[220px]" />

        <p className="text-sm text-[#b9b1a1] leading-relaxed max-w-md mx-auto">
          Assigned to{' '}
          <span className="text-[#e2c275] font-medium">{detectiveName}</span>.
          Inspect the verified timeline, cross-examine conflicting alibis, and
          cite the single contradiction that breaks the culprit.
        </p>

        <div className="mt-5 flex items-center justify-center gap-4 text-[11px] font-dossier-mono uppercase tracking-widest text-[#7b7568]">
          <span>Verified Logs</span>
          <span className="text-[#c9a24d]/60">•</span>
          <span>2 Attempts</span>
          <span className="text-[#c9a24d]/60">•</span>
          <span>1 Fatal Lie</span>
        </div>

        <button
          type="button"
          className="mt-6 inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#c9a24d] hover:bg-[#e2c275] active:scale-[0.985] text-[#090a0d] font-semibold text-sm tracking-wide cursor-pointer transition-all shadow-[0_10px_28px_-8px_rgba(201,162,77,0.55)]"
          onClick={(e) => {
            void requestExpandedMode(e.nativeEvent, 'game');
          }}
        >
          <span>Unseal Case File</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
};

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <Splash />
    </StrictMode>
  );
}
