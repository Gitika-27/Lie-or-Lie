import type { PlayerCaseState, PlayerStats } from '../../shared/api';
import type { PublicCase } from '../../shared/case';

type VerdictPanelProps = {
  publicCase: PublicCase;
  playerState: PlayerCaseState;
  playerStats: PlayerStats;
};

export const VerdictPanel = ({
  publicCase,
  playerState,
  playerStats,
}: VerdictPanelProps) => {
  const verdict = playerState.verdict;
  const breakdown = playerState.scoreBreakdown;

  if (!verdict || !breakdown) {
    return (
      <section
        className="bg-slate-900 border border-slate-800 rounded-xl p-5"
        aria-label="Verdict"
      >
        <p className="text-sm text-slate-400">
          The case verdict remains sealed until resolved.
        </p>
      </section>
    );
  }

  const decisiveEvidenceNames = verdict.correctEvidenceIds.map((id) => {
    const ev = publicCase.evidence.find((e) => e.id === id);
    return ev ? `${ev.title} (${ev.clueLabel})` : id;
  });

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-5"
      aria-label="Verdict explanation"
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 ${
          playerState.solved
            ? 'bg-emerald-500/15 border-emerald-500/50'
            : 'bg-rose-500/15 border-rose-500/50'
        }`}
      >
        <div>
          <p className="text-xs font-bold tracking-widest uppercase text-amber-300">
            {playerState.solved ? 'CASE SOLVED' : 'CASE CLOSED — LOCKED OUT'}
          </p>
          <h2 className="text-2xl font-bold text-slate-100 mt-1">
            True Culprit: {verdict.culpritName}
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            <strong>Decisive Evidence:</strong>{' '}
            {decisiveEvidenceNames.join('; ')}
          </p>
        </div>

        <div className="bg-slate-950/90 border border-slate-700 rounded-lg px-4 py-2 text-center">
          <span className="block text-2xl font-extrabold text-amber-400">
            {breakdown.finalScore}
          </span>
          <span className="text-[10px] tracking-widest uppercase text-slate-400">
            Points
          </span>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div>
          <h3 className="font-bold text-slate-200 uppercase text-xs tracking-wider mb-1">
            Solution Summary
          </h3>
          <p className="text-slate-300 leading-relaxed">{verdict.explanation}</p>
        </div>

        <div className="bg-slate-950/70 border-l-4 border-amber-400 rounded-r-lg p-3">
          <h3 className="font-bold text-amber-300 uppercase text-xs tracking-wider mb-1">
            The Fatal Contradiction
          </h3>
          <p className="text-slate-200 leading-relaxed">
            {verdict.contradiction}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-200 uppercase text-xs tracking-wider mb-1">
            Timeline Reconstruction
          </h3>
          <p className="text-slate-300 leading-relaxed">
            {verdict.timelineBreakdown}
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-200 uppercase text-xs tracking-wider mb-1">
            Why Other Suspects Are Innocent
          </h3>
          <ul className="space-y-1 text-slate-300 text-xs">
            {Object.entries(verdict.whyOthersAreInnocent).map(([id, reason]) => {
              const s = publicCase.suspects.find((item) => item.id === id);
              return (
                <li key={id}>
                  <strong className="text-slate-100">
                    {s ? s.name : id}:
                  </strong>{' '}
                  {reason}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
        <div>
          <h3 className="font-bold text-slate-200 uppercase text-xs tracking-wider mb-2">
            Score Breakdown
          </h3>
          <table className="w-full text-xs text-slate-300">
            <tbody>
              <tr className="border-b border-slate-800">
                <td className="py-1.5">Base Case Reward</td>
                <td className="py-1.5 text-right font-semibold">
                  +{breakdown.baseScore}
                </td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-1.5">Thoroughness Bonus</td>
                <td className="py-1.5 text-right font-semibold">
                  +{breakdown.evidenceBonus}
                </td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-1.5">
                  Hint Penalties ({playerState.revealedHints.length})
                </td>
                <td className="py-1.5 text-right font-semibold text-rose-400">
                  -{breakdown.hintPenalty}
                </td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-1.5">Wrong Accusation Penalties</td>
                <td className="py-1.5 text-right font-semibold text-rose-400">
                  -{breakdown.wrongAccusationPenalty}
                </td>
              </tr>
              <tr>
                <td className="pt-2 font-bold text-amber-300">Final Score</td>
                <td className="pt-2 text-right font-bold text-amber-300 text-sm">
                  {breakdown.finalScore}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-3 space-y-2">
          <h3 className="font-bold text-slate-200 uppercase text-xs tracking-wider">
            Detective Record ({playerStats.username})
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-500 block">Solved / Played</span>
              <strong className="text-slate-100">
                {playerStats.casesSolved} / {playerStats.casesPlayed}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Career Score</span>
              <strong className="text-amber-300">{playerStats.totalScore}</strong>
            </div>
            <div>
              <span className="text-slate-500 block">Current Streak</span>
              <strong className="text-slate-100">
                {playerStats.currentStreak}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Best Streak</span>
              <strong className="text-slate-100">{playerStats.bestStreak}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
