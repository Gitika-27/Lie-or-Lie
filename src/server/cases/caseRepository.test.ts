import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  CASE_RECORDS,
  getDailyCaseRecord,
  toPublicCase,
} from './caseRepository';

void describe('CaseRepository & PublicCase Security Invariants', () => {
  void it('provides 6 original, logically consistent cases with unique IDs and dates', () => {
    assert.ok(CASE_RECORDS.length >= 5 && CASE_RECORDS.length <= 7);

    const ids = new Set(CASE_RECORDS.map((r) => r.publicCase.id));
    const numbers = new Set(CASE_RECORDS.map((r) => r.publicCase.caseNumber));
    const dates = new Set(CASE_RECORDS.map((r) => r.publicCase.date));

    assert.equal(ids.size, CASE_RECORDS.length);
    assert.equal(numbers.size, CASE_RECORDS.length);
    assert.equal(dates.size, CASE_RECORDS.length);
  });

  void it('validates culprit, statements, correctEvidenceIds, and innocence reasons for every case', () => {
    for (const record of CASE_RECORDS) {
      const { publicCase, solution, hints } = record;

      assert.ok(publicCase.suspects.length >= 4);
      assert.ok(publicCase.statements.length >= 4);
      assert.ok(publicCase.evidence.length >= 3);
      assert.ok(publicCase.timeline.length >= 4);
      assert.ok(hints.length >= 2);

      const culprit = publicCase.suspects.find(
        (s) => s.id === solution.culpritId
      );
      assert.ok(culprit, `Culprit missing in ${publicCase.id}`);
      assert.equal(solution.culpritName, culprit.name);

      assert.ok(solution.correctEvidenceIds.length >= 1);
      for (const evId of solution.correctEvidenceIds) {
        const found = publicCase.evidence.find((ev) => ev.id === evId);
        assert.ok(found, `Correct evidence ${evId} missing in ${publicCase.id}`);
      }

      for (const suspect of publicCase.suspects) {
        const hasStatement = publicCase.statements.some(
          (st) => st.suspectId === suspect.id
        );
        assert.ok(
          hasStatement,
          `Missing statement for ${suspect.id} in ${publicCase.id}`
        );

        if (suspect.id !== solution.culpritId) {
          assert.ok(
            Boolean(solution.whyOthersAreInnocent[suspect.id]),
            `Missing innocence explanation for ${suspect.id} in ${publicCase.id}`
          );
        } else {
          assert.equal(solution.whyOthersAreInnocent[suspect.id], undefined);
        }
      }
    }
  });

  void it('never leaks culpritId, correctEvidenceIds, explanation, or hint text in PublicCase', () => {
    for (const record of CASE_RECORDS) {
      const publicCase = toPublicCase(record);
      const serialized = JSON.stringify(publicCase);

      assert.ok(!serialized.includes('culpritId'));
      assert.ok(!serialized.includes('correctEvidenceIds'));
      assert.ok(!serialized.includes('whyOthersAreInnocent'));
      assert.ok(!serialized.includes(record.solution.explanation));
      assert.ok(!serialized.includes(record.solution.contradiction));

      for (const hint of record.hints) {
        assert.ok(!serialized.includes(hint.text));
      }
    }
  });

  void it('resolves daily cases deterministically by date', () => {
    assert.equal(getDailyCaseRecord('2026-12-08').publicCase.id, 'case-001');
    assert.equal(getDailyCaseRecord('2026-12-10').publicCase.id, 'case-003');
    assert.equal(getDailyCaseRecord('2026-12-13').publicCase.id, 'case-006');
  });
});
