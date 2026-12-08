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
import { AccusationStage } from './AccusationStage';
import { CaseIntroStage } from './CaseIntroStage';
import { EvidenceBoardStage } from './EvidenceBoardStage';
import { HintSidebar } from './HintSidebar';
import { WaxSealEmblem } from './NoirIcons';
import { OpeningCover } from './OpeningCover';
import { ResultScoreStage } from './ResultScoreStage';
import { StageStepper, type UiStageKey } from './StageStepper';
import { StatementComparisonStage } from './StatementComparisonStage';
import { SuspectProfilesStage } from './SuspectProfilesStage';
import { VerdictStage } from './VerdictStage';

type GameAppProps = {
  api?: CaseApiClient;
  initialDate?: string;
  skipOpeningCover?: boolean;
};

type ActiveView = 'cover' | UiStageKey;

function shouldShowCover(state: PlayerCaseState): boolean {
  return (
    state.stage === 'briefing' &&
    !state.solved &&
    !state.lockedOut &&
    state.attempts.length === 0 &&
    state.inspectedEvidenceIds.length === 0 &&
    state.selectedSuspectId === null &&
    state.selectedEvidenceIds.length === 0
  );
}

export const GameApp = ({
  api = httpCaseApi,
  initialDate,
  skipOpeningCover = false,
}: GameAppProps) => {
  const [publicCase, setPublicCase] = useState<PublicCase | null>(null);
  const [availableCases, setAvailableCases] = useState<CaseSummary[]>([]);
  const [playerState, setPlayerState] = useState<PlayerCaseState | null>(null);
  const [playerStats, setPlayerStats] = useState<PlayerStats | null>(null);
  const [username, setUsername] = useState<string>('detective');
  const [activeView, setActiveView] = useState<ActiveView>('cover');
  const [focusedSuspectId, setFocusedSuspectId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const applyInitPayload = useCallback(
    (payload: CaseInitResponse) => {
      setPublicCase(payload.publicCase);
      setAvailableCases(payload.availableCases);
      setPlayerState(payload.playerState);
      setPlayerStats(payload.playerStats);
      setUsername(payload.username);
      setFocusedSuspectId(null);
      setFeedbackMessage(null);
      if (!skipOpeningCover && shouldShowCover(payload.playerState)) {
        setActiveView('cover');
      } else {
        setActiveView(payload.playerState.stage);
      }
    },
    [skipOpeningCover]
  );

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

  const syncBackendStage = async (stage: InvestigationStage) => {
    if (!publicCase || !playerState) return;
    if (stage === 'verdict' && !playerState.solved && !playerState.lockedOut) {
      return;
    }
    setPlayerState((prev) => (prev ? { ...prev, stage } : prev));
    const res = await api.updateProgress({ caseId: publicCase.id, stage });
    if (res.ok) {
      setPlayerState(res.playerState);
    }
  };

  const handleStageSelect = async (nextStage: UiStageKey) => {
    if (!publicCase || !playerState) return;
    const completed = playerState.solved || playerState.lockedOut;
    if ((nextStage === 'verdict' || nextStage === 'results') && !completed) {
      return;
    }
    setFeedbackMessage(null);
    setActiveView(nextStage);

    if (nextStage === 'comparison') {
      if (playerState.stage === 'briefing') {
        await syncBackendStage('evidence');
      }
      return;
    }

    if (nextStage === 'results') {
      if (playerState.stage !== 'verdict') {
        await syncBackendStage('verdict');
      }
      return;
    }

    await syncBackendStage(nextStage);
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
        'Incomplete indictment: select both a prime suspect and at least one decisive piece of evidence.'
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
        if (res.playerState.solved || res.playerState.lockedOut) {
          setActiveView('verdict');
        }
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
      <main className="noir-backdrop min-h-screen text-[#f3eee3] p-4 flex items-center justify-center">
        <div className="noir-card-gold rounded-2xl px-7 py-5 text-center space-y-2 animate-noir-curtain">
          <WaxSealEmblem className="w-10 h-10 mx-auto" />
          <p className="font-dossier-mono text-xs uppercase tracking-[0.22em] text-[#c9a24d]">
            Unsealing Case Dossier...
          </p>
        </div>
      </main>
    );
  }

  if (error || !publicCase || !playerState || !playerStats) {
    return (
      <main className="noir-backdrop min-h-screen text-[#f3eee3] p-4 flex items-center justify-center">
        <div
          role="alert"
          className="noir-card border-[#d45153]/60 rounded-2xl px-6 py-5 text-sm text-[#f7c8c9] max-w-md text-center space-y-2"
        >
          <p className="font-dossier-mono text-xs uppercase tracking-widest text-[#f08b8d]">
            Dossier Unavailable
          </p>
          <p>{error ?? 'Case file could not be loaded.'}</p>
        </div>
      </main>
    );
  }

  const isCompleted = playerState.solved || playerState.lockedOut;
  const attemptsLeft = Math.max(
    0,
    playerState.maxAttempts - playerState.attempts.length
  );
  const stepperStage: UiStageKey =
    activeView === 'cover' ? 'briefing' : activeView;

  return (
    <main className="noir-backdrop min-h-screen text-[#f3eee3] p-3 sm:p-5 overflow-x-hidden">
      <div className="noir-grain-overlay fixed inset-0" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Investigation Header */}
        <header className="noir-card rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5 mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <WaxSealEmblem className="w-9 h-9 shrink-0" />
            <div>
              <span className="font-editorial text-base sm:text-lg font-bold tracking-[0.14em] uppercase text-[#e2c275] block leading-none">
                The Perfect Lie
              </span>
              <p className="font-dossier-mono text-[11px] text-[#7b7568] mt-1">
                Detective: <span className="text-[#b9b1a1]">{username}</span> •
                Daily Logic Mystery
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="flex items-center gap-2 text-xs text-[#7b7568]">
              <span className="font-dossier-mono uppercase tracking-wider text-[10px] hidden sm:inline">
                Archive:
              </span>
              <select
                aria-label="Select daily case"
                value={publicCase.id}
                onChange={(e) => {
                  void handleSelectCase(e.target.value);
                }}
                className="bg-[#0b0d11] border border-[#f3eee3]/15 hover:border-[#c9a24d]/45 rounded-lg px-2.5 py-1.5 text-xs text-[#f3eee3] cursor-pointer"
              >
                {availableCases.map((c) => (
                  <option key={c.id} value={c.id}>
                    #{String(c.caseNumber).padStart(3, '0')} — {c.title} (
                    {c.date})
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-center gap-2 font-dossier-mono text-[11px]">
              <span className="px-3 py-1 rounded-full bg-[#0b0d11] border border-[#c9a24d]/30 text-[#b9b1a1]">
                {isCompleted ? 'Score' : 'Est'}:{' '}
                <strong className="text-[#e2c275]">{projectedScore}</strong>
              </span>
              <span
                className={`px-3 py-1 rounded-full bg-[#0b0d11] border ${
                  attemptsLeft === 1 && !isCompleted
                    ? 'border-[#d45153]/50 text-[#f08b8d]'
                    : 'border-[#f3eee3]/12 text-[#b9b1a1]'
                }`}
              >
                Attempts: <strong className="text-[#f3eee3]">{attemptsLeft}</strong>/
                {playerState.maxAttempts}
              </span>
            </div>
          </div>
        </header>

        {activeView === 'cover' ? (
          <OpeningCover
            publicCase={publicCase}
            username={username}
            playerStats={playerStats}
            onEnterInvestigation={() => {
              setActiveView('briefing');
            }}
          />
        ) : (
          <>
            <StageStepper
              activeStage={stepperStage}
              isCompleted={isCompleted}
              onSelectStage={(stage) => {
                void handleStageSelect(stage);
              }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_290px] gap-4 items-start">
              <div>
                {activeView === 'briefing' && (
                  <CaseIntroStage
                    publicCase={publicCase}
                    onProceedToSuspects={() => {
                      void handleStageSelect('suspects');
                    }}
                    onOpenOpeningCover={() => {
                      setActiveView('cover');
                    }}
                  />
                )}

                {activeView === 'suspects' && (
                  <SuspectProfilesStage
                    suspects={publicCase.suspects}
                    statements={publicCase.statements}
                    selectedSuspectId={playerState.selectedSuspectId}
                    locked={isCompleted}
                    onSelectSuspect={(id) => {
                      void handleSelectSuspect(id);
                    }}
                    onInspectSuspectStatement={(suspectId) => {
                      setFocusedSuspectId(suspectId);
                      void handleStageSelect('comparison');
                    }}
                    onBackToBriefing={() => {
                      void handleStageSelect('briefing');
                    }}
                    onContinueToEvidence={() => {
                      void handleStageSelect('evidence');
                    }}
                  />
                )}

                {activeView === 'evidence' && (
                  <EvidenceBoardStage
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
                    onContinueToComparison={() => {
                      void handleStageSelect('comparison');
                    }}
                  />
                )}

                {activeView === 'comparison' && (
                  <StatementComparisonStage
                    publicCase={publicCase}
                    selectedSuspectId={playerState.selectedSuspectId}
                    inspectedEvidenceIds={playerState.inspectedEvidenceIds}
                    selectedEvidenceIds={playerState.selectedEvidenceIds}
                    locked={isCompleted}
                    focusedSuspectId={focusedSuspectId}
                    onSelectSuspect={(id) => {
                      void handleSelectSuspect(id);
                    }}
                    onToggleEvidenceSelection={(id) => {
                      void handleToggleEvidence(id);
                    }}
                    onInspectEvidence={(id) => {
                      void handleInspectEvidence(id);
                    }}
                    onBackToEvidence={() => {
                      void handleStageSelect('evidence');
                    }}
                    onProceedToAccusation={() => {
                      void handleStageSelect('accusation');
                    }}
                  />
                )}

                {activeView === 'accusation' && (
                  <AccusationStage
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
                    onReviewComparison={() => {
                      void handleStageSelect('comparison');
                    }}
                    onSubmit={() => {
                      void handleSubmitAccusation();
                    }}
                  />
                )}

                {activeView === 'verdict' && (
                  <VerdictStage
                    publicCase={publicCase}
                    playerState={playerState}
                    onViewResults={() => {
                      void handleStageSelect('results');
                    }}
                  />
                )}

                {activeView === 'results' && (
                  <ResultScoreStage
                    publicCase={publicCase}
                    playerState={playerState}
                    playerStats={playerStats}
                    availableCases={availableCases}
                    onSelectCase={(caseId) => {
                      void handleSelectCase(caseId);
                    }}
                    onBackToVerdict={() => {
                      void handleStageSelect('verdict');
                    }}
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
          </>
        )}
      </div>
    </main>
  );
};
