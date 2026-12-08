import './index.css';

import { context, requestExpandedMode } from '@devvit/web/client';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export const Splash = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen gap-4 bg-slate-950 text-slate-100 p-6">
      <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-400">
        Daily Mystery • Case #001
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight text-center">
        The Perfect Lie
      </h1>
      <p className="text-sm text-center text-slate-300 max-w-md">
        Welcome, <span className="text-amber-300">{context.username ?? 'Detective'}</span>.
        Four suspects, verified timelines, and one fatal contradiction. Inspect
        the evidence and catch the culprit.
      </p>
      <button
        type="button"
        className="mt-2 px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer transition-colors"
        onClick={(e) => {
          void requestExpandedMode(e.nativeEvent, 'game');
        }}
      >
        Open Case File
      </button>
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
