import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CASE_RECORDS } from '../cases/caseRepository';
import { createApiRouter } from '../routes/api';
import { InMemoryStateStore } from '../storage/stateStore';
import {
  BASE_SCORE,
  DetectiveEngine,
  EVIDENCE_BONUS,
  WRONG_ACCUSATION_PENALTY,
} from './detectiveEngine';

void describe('DetectiveEngine & Hono Server API', () => {
  function setup(maxAttempts = 2) {
    const store = new InMemoryStateStore();
    const engine = new DetectiveEngine(store, { maxAttempts });
    return { store, engine };
  }

  void it('manages stages and prevents jumping to verdict before completion', async () => {
    const { engine } = setup();
    const loaded = await engine.loadCase('detective-1', 'post-1', {
      caseId: 'case-001',
    });
    assert.ok(loaded);
    assert.equal(loaded.playerState.stage, 'briefing');

    const premature = await engine.updateProgress('detective-1', {
      caseId: 'case-001',
      stage: 'verdict',
    });
    assert.equal(premature.ok, false);

    const moved = await engine.updateProgress('detective-1', {
      caseId: 'case-001',
      stage: 'suspects',
      selectedSuspectId: 'suspect-arthur',
    });
    assert.equal(moved.ok, true);
    assert.equal(moved.playerState.stage, 'suspects');
    assert.equal(moved.playerState.selectedSuspectId, 'suspect-arthur');
  });

  void it('solves all 6 cases cleanly and updates PlayerStats', async () => {
    const { engine } = setup();

    for (const [idx, record] of CASE_RECORDS.entries()) {
      const caseId = record.publicCase.id;
      await engine.updateProgress('master-sleuth', {
        caseId,
        inspectedEvidenceIds: record.publicCase.evidence.map((e) => e.id),
      });

      const res = await engine.submitAccusation('master-sleuth', {
        caseId,
        suspectId: record.solution.culpritId,
        evidenceIds: record.solution.correctEvidenceIds,
      });

      assert.equal(res.ok, true);
      assert.equal(res.code, 'SOLVED');
      assert.equal(res.playerState?.solved, true);
      assert.equal(res.playerState?.stage, 'verdict');
      assert.equal(res.playerState?.score, BASE_SCORE + EVIDENCE_BONUS);
      assert.equal(
        res.playerState?.verdict?.culpritId,
        record.solution.culpritId
      );
      assert.equal(res.playerStats?.casesSolved, idx + 1);
      assert.equal(res.playerStats?.currentStreak, idx + 1);
    }
  });

  void it('rejects incomplete and invalid submissions without consuming attempts', async () => {
    const { engine } = setup();

    const missingBoth = await engine.submitAccusation('u1', {
      caseId: 'case-001',
      suspectId: '',
      evidenceIds: [],
    });
    assert.equal(missingBoth.ok, false);
    assert.equal(missingBoth.code, 'INCOMPLETE_SUBMISSION');
    assert.equal(missingBoth.attemptsRemaining, 2);

    const missingEvidence = await engine.submitAccusation('u1', {
      caseId: 'case-001',
      suspectId: 'suspect-arthur',
      evidenceIds: [],
    });
    assert.equal(missingEvidence.ok, false);
    assert.equal(missingEvidence.code, 'INCOMPLETE_SUBMISSION');
    assert.equal(missingEvidence.attemptsRemaining, 2);

    const unknownSuspect = await engine.submitAccusation('u1', {
      caseId: 'case-001',
      suspectId: 'suspect-ghost',
      evidenceIds: ['ev-001-comms'],
    });
    assert.equal(unknownSuspect.ok, false);
    assert.equal(unknownSuspect.code, 'INVALID_SELECTION');
    assert.equal(unknownSuspect.attemptsRemaining, 2);
  });

  void it('prevents shotgunning all evidence and penalizes wrong accusations + hints', async () => {
    const { engine } = setup();

    // Selecting all evidence exhibits to brute-force must fail
    const shotgun = await engine.submitAccusation('u2', {
      caseId: 'case-001',
      suspectId: 'suspect-arthur',
      evidenceIds: [
        'ev-001-access',
        'ev-001-comms',
        'ev-001-alibis',
        'ev-001-plinth',
      ],
    });
    assert.equal(shotgun.ok, false);
    assert.equal(shotgun.code, 'INCORRECT');
    assert.equal(shotgun.attemptsRemaining, 1);
    assert.equal(shotgun.playerState?.verdict, null);

    // Request hint 0 (-100) twice — idempotent
    const h1 = await engine.requestHint('u2', 'case-001', 0);
    assert.equal(h1.ok, true);
    const h2 = await engine.requestHint('u2', 'case-001', 0);
    assert.equal(h2.ok, true);
    if (h2.ok) {
      assert.equal(h2.playerState.revealedHints.length, 1);
    }

    // Solve on 2nd attempt
    const solved = await engine.submitAccusation('u2', {
      caseId: 'case-001',
      suspectId: 'suspect-arthur',
      evidenceIds: ['ev-001-comms'],
    });
    assert.equal(solved.ok, true);
    assert.equal(solved.code, 'SOLVED');
    assert.equal(
      solved.playerState?.score,
      BASE_SCORE - WRONG_ACCUSATION_PENALTY - 100
    );
  });

  void it('locks out after maxAttempts and blocks repeated attempts after completion', async () => {
    const { engine } = setup(2);

    const w1 = await engine.submitAccusation('u3', {
      caseId: 'case-002',
      suspectId: 'suspect-owen',
      evidenceIds: ['ev-002-tox'],
    });
    assert.equal(w1.code, 'INCORRECT');
    assert.equal(w1.attemptsRemaining, 1);

    const w2 = await engine.submitAccusation('u3', {
      caseId: 'case-002',
      suspectId: 'suspect-maya',
      evidenceIds: ['ev-002-desk'],
    });
    assert.equal(w2.ok, false);
    assert.equal(w2.code, 'LOCKED_OUT');
    assert.equal(w2.attemptsRemaining, 0);
    assert.equal(w2.playerState?.lockedOut, true);
    assert.equal(w2.playerState?.score, 0);
    assert.equal(w2.playerState?.verdict?.culpritId, 'suspect-beatrice');
    assert.equal(w2.playerStats?.casesSolved, 0);
    assert.equal(w2.playerStats?.currentStreak, 0);

    // Repeated attempt even with the right answer must be blocked
    const repeat = await engine.submitAccusation('u3', {
      caseId: 'case-002',
      suspectId: 'suspect-beatrice',
      evidenceIds: ['ev-002-access'],
    });
    assert.equal(repeat.ok, false);
    assert.equal(repeat.code, 'ALREADY_COMPLETED');
    assert.equal(repeat.playerState?.attempts.length, 2);
    assert.equal(repeat.playerState?.solved, false);
  });

  void it('handles HTTP API routes without leaking secrets and returns proper status codes', async () => {
    const store = new InMemoryStateStore();
    const router = createApiRouter({
      store,
      getPostId: () => 't3_testpost',
      getUsername: async () => 'reddit-detective',
    });

    const initRes = await router.request('/init?date=2026-12-08');
    assert.equal(initRes.status, 200);
    const initText = await initRes.text();
    assert.ok(!initText.includes('culpritId'));
    assert.ok(!initText.includes('correctEvidenceIds'));

    const incompleteRes = await router.request('/accuse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ caseId: 'case-001', suspectId: 'suspect-arthur' }),
    });
    assert.equal(incompleteRes.status, 400);

    const solveRes = await router.request('/accuse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        caseId: 'case-001',
        suspectId: 'suspect-arthur',
        evidenceIds: ['ev-001-comms'],
      }),
    });
    assert.equal(solveRes.status, 200);

    const repeatRes = await router.request('/accuse', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        caseId: 'case-001',
        suspectId: 'suspect-arthur',
        evidenceIds: ['ev-001-comms'],
      }),
    });
    assert.equal(repeatRes.status, 409);
  });
});
