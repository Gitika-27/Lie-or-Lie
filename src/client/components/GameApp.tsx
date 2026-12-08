import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  CaseInitResponse,
  PlayerCaseState,
  PlayerStats,
} from '../../shared/api';
import type {
  CaseSummary,
  InvestigationStage,
  PublicCase,
} from '../../shared/case';
import { httpCaseApi, type CaseApiClient } from '../api/caseApi';
import { AccusationPanel } from './AccusationPanel';
import { BriefingPanel } from './BriefingPanel';
import { EvidencePanel } from './EvidencePanel';
import { HintSidebar } from './HintSidebar';
import { StageStepper } from './StageStepper';
import { SuspectsPanel } from './SuspectsPanel';
import { VerdictPanel } from './VerdictPanel';

type GameAppProps = {
  api?: CaseApiClient;
  initialDate?: string;
};

export const GameApp = ({ api = httpCaseApi, initialDate }: GameAppProps) => {
  const [publicCase, setPublicCase] = useState<PublicCase | null>(null);
  const [availableCases, setAvailableCases] = useState<CaseSummary[]>([]);
  const [playerState, setPlayerState] = useState<PlayerCaseState | null>(null);
  const [playerStats, setPlayerStats] = useState<PlayerStats | null>(null);
  const [username, setUsername] = useState<string>('detective');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const applyInitPayload = useCallback((payload: CaseInitResponse) => {
    setPublicCase(payload.publicCase);
    setAvailableCases(payload.availableCases);
    setPlayerState(payload.playerState);
    setPlayerStats(payload.playerStats);
    setUsername(payload.username);
    setFeedbackMessage(null);
  }, []);

  useEffect(() => {
    let active = true;
    const initPromise = initialDate
      ? api.initCase({ date: initialDate })
      : api.initCase();

    void initPromise
      .then((payload) => {
        if (!active) return;
        applyInitPayload(payload);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load case.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [api, initialDate, applyInitPayload]);

  const handleSelectCase = async (caseId: string) => {
    setLoading(true);
    setError(null);
    try {
      const payload = await api.initCase({ caseId });
      applyInitPayload(payload);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to switch case.');
    } finally {
      setLoading(false);
    }
  };

  const handleStageChange = async (stage: InvestigationStage) => {
    if (!publicCase || !playerState) return;
    if (stage === 'verdict' && !playerState.solved && !playerState.lockedOut) {
      return;
    }
    setFeedbackMessage(null);
    setPlayerState((prev) => (prev ? { ...prev, stage } : prev));
    const res = await api.updateProgress({ caseId: publicCase.id, stage });
    if (res.ok) {
      setPlayerState(res.playerState);
    }
  };

  const handleSelectSuspect = async (suspectId: string) => {
    if (
      !publicCase ||
      !playerState ||
      playerState.solved ||
      playerState.lockedOut
    ) {
      return;
    }
    const nextId = suspectId || null;
    setFeedbackMessage(null);
    setPlayerState((prev) =>
      prev ? { ...prev, selectedSuspectId: nextId } : prev
    );
    const res = await api.updateProgress({
      caseId: publicCase.id,
      selectedSuspectId: nextId,
    });
    if (res.ok) {
      setPlayerState(res.playerState);
    }
  };

  const handleInspectEvidence = async (evidenceId: string) => {
    if (!publicCase || !playerState) return;
    setPlayerState((prev) =>
      prev
        ? {
            ...prev,
            inspectedEvidenceIds: Array.from(
              new Set([...prev.inspectedEvidenceIds, evidenceId])
            ),
          }
        : prev
    );
    const res = await api.updateProgress({
      caseId: publicCase.id,
      inspectedEvidenceIds: [evidenceId],
    });
    if (res.ok) {
      const serverIds = res.playerState.inspectedEvidenceIds;
      setPlayerState((prev) =>
        prev
          ? {
              ...prev,
              inspectedEvidenceIds: Array.from(
                new Set([...prev.inspectedEvidenceIds, ...serverIds])
              ),
            }
          : prev
      );
    }
  };

  const handleToggleEvidence = async (evidenceId: string) => {
    if (
      !publicCase ||
      !playerState ||
      playerState.solved ||
      playerState.lockedOut
    ) {
      return;
    }
    setFeedbackMessage(null);
    const alreadySelected = playerState.selectedEvidenceIds.includes(evidenceId);
    const nextSelected = alreadySelected
      ? playerState.selectedEvidenceIds.filter((id) => id !== evidenceId)
      : [...playerState.selectedEvidenceIds, evidenceId];

    setPlayerState((prev) =>
      prev ? { ...prev, selectedEvidenceIds: nextSelected } : prev
    );
    const res = await api.updateProgress({
      caseId: publicCase.id,
      selectedEvidenceIds: nextSelected,
    });
    if (res.ok) {
      setPlayerState(res.playerState);
    }
  };

  const handleUnlockHint = async (hintIndex: number) => {
    if (!publicCase || !playerState) return;
    const res = await api.requestHint(publicCase.id, hintIndex);
    if (res.ok) {
      setPlayerState(res.playerState);
    } else {
      setFeedbackMessage(res.message);
    }
  };

  const handleSubmitAccusation = async () => {
    if (!publicCase || !playerState) return;
    if (
      !playerState.selectedSuspectId ||
      playerState.selectedEvidenceIds.length === 0
    ) {
      setFeedbackMessage(
        'Incomplete accusation: select both a prime suspect and at least one decisive piece of evidence.'
      );
      return;
    }

    setSubmitting(true);
    setFeedbackMessage(null);
    try {
      const res = await api.submitAccusation({
        caseId: publicCase.id,
        suspectId: playerState.selectedSuspectId,
        evidenceIds: playerState.selectedEvidenceIds,
      });
      if (res.playerState) {
        setPlayerState(res.playerState);
      }
      if (res.playerStats) {
        setPlayerStats(res.playerStats);
      }
      if (!res.ok) {
        setFeedbackMessage(res.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const projectedScore = useMemo(() => {
    if (!playerState || !publicCase) return 1000;
    if (playerState.score !== null) return playerState.score;
    const hintPenalty = playerState.revealedHints.reduce(
      (sum, h) => sum + h.penalty,
      0
    );
    const wrongPenalty =
      playerState.attempts.filter((a) => !a.correct).length * 250;
    const allInspected = publicCase.evidence.every((ev) =>
      playerState.inspectedEvidenceIds.includes(ev.id)
    );
    const bonus = allInspected ? 100 : 0;
    return Math.max(100, 1000 + bonus - hintPenalty - wrongPenalty);
  }, [publicCase, playerState]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 p-4 flex items-center justify-center">
        <div className="bg-slate-900 border border-slate-800 rounded-xl px-6 py-4 text-sm text-slate-300">
          Loading daily case dossier...
        </div>
      </main>
    );
  }

  if (error || !publicCase || !playerState || !playerStats) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 p-4 flex items-center justify-center">
        <div
          role="alert"
          className="bg-rose-500/15 border border-rose-500/60 text-rose-200 rounded-xl px-6 py-4 text-sm"
        >
          {error ?? 'Case file unavailable.'}
        </div>
      </main>
    );
  }

  const isCompleted = playerState.solved || playerState.lockedOut;
  const attemptsLeft = Math.max(
    0,
    playerState.maxAttempts - playerState.attempts.length
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-4">
      <div className="max-w-5xl mx-auto">
        <header className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 mb-4">
          <div>
            <span className="text-base font-extrabold tracking-widest text-amber-400">
              THE PERFECT LIE
            </span>
            <p className="text-xs text-slate-400">
              Detective: {username} • Daily Logic Mystery
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-slate-400">
              <span>Case:</span>
              <select
                aria-label="Select daily case"
                value={publicCase.id}
                onChange={(e) => {
                  void handleSelectCase(e.target.value);
                }}
                className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
              >
                {availableCases.map((c) => (
                  <option key={c.id} value={c.id}>
                    #{c.caseNumber} — {c.title} ({c.date})
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-700">
                {isCompleted ? 'Final' : 'Projected'}:{' '}
                <strong className="text-amber-300">{projectedScore}</strong>
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-950 border border-slate-700">
                Attempts: <strong>{attemptsLeft}</strong>/
                {playerState.maxAttempts}
              </span>
            </div>
          </div>
        </header>

        <StageStepper
          currentStage={playerState.stage}
          isCompleted={isCompleted}
          onSelectStage={(stage) => {
            void handleStageChange(stage);
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] gap-4">
          <div>
            {playerState.stage === 'briefing' && (
              <BriefingPanel
                publicCase={publicCase}
                onContinue={() => {
                  void handleStageChange('suspects');
                }}
              />
            )}

            {playerState.stage === 'suspects' && (
              <SuspectsPanel
                suspects={publicCase.suspects}
                statements={publicCase.statements}
                selectedSuspectId={playerState.selectedSuspectId}
                locked={isCompleted}
                onSelectSuspect={(id) => {
                  void handleSelectSuspect(id);
                }}
                onContinue={() => {
                  void handleStageChange('evidence');
                }}
              />
            )}

            {playerState.stage === 'evidence' && (
              <EvidencePanel
                evidence={publicCase.evidence}
                inspectedEvidenceIds={playerState.inspectedEvidenceIds}
                selectedEvidenceIds={playerState.selectedEvidenceIds}
                locked={isCompleted}
                onInspectEvidence={(id) => {
                  void handleInspectEvidence(id);
                }}
                onToggleEvidenceSelection={(id) => {
                  void handleToggleEvidence(id);
                }}
                onContinue={() => {
                  void handleStageChange('accusation');
                }}
              />
            )}

            {playerState.stage === 'accusation' && (
              <AccusationPanel
                publicCase={publicCase}
                playerState={playerState}
                submitting={submitting}
                feedbackMessage={feedbackMessage}
                onSelectSuspect={(id) => {
                  void handleSelectSuspect(id);
                }}
                onToggleEvidence={(id) => {
                  void handleToggleEvidence(id);
                }}
                onSubmit={() => {
                  void handleSubmitAccusation();
                }}
              />
            )}

            {playerState.stage === 'verdict' && (
              <VerdictPanel
                publicCase={publicCase}
                playerState={playerState}
                playerStats={playerStats}
              />
            )}
          </div>

          <HintSidebar
            publicCase={publicCase}
            playerState={playerState}
            playerStats={playerStats}
            disabled={isCompleted}
            onUnlockHint={(idx) => {
              void handleUnlockHint(idx);
            }}
          />
        </div>
      </div>
    </main>
  );
};
