/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import test from 'node:test';

import {evaluate} from '@proof-carrying-workflows/kernel';

const AUDITED_BASELINE = 'snapshot:audit-owner-approved-base';
const FIX_RESULT = 'snapshot:audit-fix-result';

function approvedAuditFixInput() {
  return {
    repositoryState: {
      version: '1',
      baselineSnapshot: AUDITED_BASELINE,
      resultSnapshot: FIX_RESULT,
    },
    authorization: {
      version: '1',
      id: 'authorization:audit-batch-017',
      baselineSnapshot: AUDITED_BASELINE,
      allowedPathSelectors: [
        {kind: 'path', value: 'src/export/serializer.mjs'},
        {kind: 'path', value: 'test/export/serializer.test.mjs'},
      ],
      deniedPathSelectors: [
        {kind: 'glob', value: '.internal/audit/**'},
        {kind: 'glob', value: 'shared/**'},
        {kind: 'glob', value: 'release/**'},
      ],
      allowedActions: ['add', 'modify'],
      requiredEvidence: ['export-regression', 'package-quality-gate'],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: AUDITED_BASELINE,
      resultSnapshot: FIX_RESULT,
      changes: [
        {action: 'modify', path: 'src/export/serializer.mjs'},
        {action: 'add', path: 'test/export/serializer.test.mjs'},
      ],
      evidence: [
        {id: 'export-regression', result: 'pass', resultSnapshot: FIX_RESULT},
        {id: 'package-quality-gate', result: 'pass', resultSnapshot: FIX_RESULT},
      ],
    },
    claims: {
      version: '1',
      claims: [
        {
          id: 'audit:finding:AUD-017:open',
          state: 'current',
          snapshot: AUDITED_BASELINE,
          pathDependencySelectors: [
            {kind: 'path', value: 'src/export/serializer.mjs'},
            {kind: 'path', value: 'test/export/serializer.test.mjs'},
          ],
        },
        {
          id: 'audit:area:export-processing:reviewed',
          state: 'current',
          snapshot: AUDITED_BASELINE,
          pathDependencySelectors: [
            {kind: 'glob', value: 'src/export/**'},
            {kind: 'glob', value: 'test/export/**'},
          ],
        },
        {
          id: 'audit:area:permissions:closed',
          state: 'current',
          snapshot: AUDITED_BASELINE,
          pathDependencySelectors: [
            {kind: 'glob', value: 'src/permissions/**'},
            {kind: 'glob', value: 'test/permissions/**'},
          ],
        },
      ],
    },
  };
}

function claimById(result, id) {
  return result.claims.find((claim) => claim.id === id);
}

function evidenceById(result, id) {
  return result.evidence.find((record) => record.id === id);
}

test('separately owner-approved audit-fix-only transition is eligible for main-audit revalidation', () => {
  const result = evaluate(approvedAuditFixInput());

  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.violations, []);
  assert.deepEqual(result.transition, {
    baselineSnapshot: AUDITED_BASELINE,
    resultSnapshot: FIX_RESULT,
  });
  assert.deepEqual(result.changes, [
    {action: 'modify', path: 'src/export/serializer.mjs'},
    {action: 'add', path: 'test/export/serializer.test.mjs'},
  ]);
});

test('canonical audit lifecycle record is protected from the fix authority', () => {
  const input = approvedAuditFixInput();
  input.changeSet.changes.push({action: 'modify', path: '.internal/audit/pre-release.md'});
  const result = evaluate(input);
  const violations = result.violations.filter(({path}) => path === '.internal/audit/pre-release.md');

  assert.equal(result.decision, 'reject');
  assert.deepEqual(violations.map(({code}) => code), [
    'change.path-denied',
    'change.path-outside-authorization',
  ]);
});

test('shared-package edit is denied to the bounded package fix', () => {
  const input = approvedAuditFixInput();
  input.changeSet.changes.push({action: 'modify', path: 'shared/base/export.mjs'});
  const result = evaluate(input);
  const violations = result.violations.filter(({path}) => path === 'shared/base/export.mjs');

  assert.equal(result.decision, 'reject');
  assert.deepEqual(violations.map(({code}) => code), [
    'change.path-denied',
    'change.path-outside-authorization',
  ]);
});

test('unapproved sibling path remains outside exact fix authority', () => {
  const input = approvedAuditFixInput();
  input.changeSet.changes.push({action: 'modify', path: 'src/export/controller.mjs'});
  const result = evaluate(input);
  const violations = result.violations.filter(({path}) => path === 'src/export/controller.mjs');

  assert.equal(result.decision, 'reject');
  assert.deepEqual(violations.map(({code}) => code), ['change.path-outside-authorization']);
});

test('unapproved delete action remains outside exact fix authority', () => {
  const input = approvedAuditFixInput();
  input.changeSet.changes[0].action = 'delete';
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.ok(result.violations.some((violation) =>
    violation.code === 'change.action-not-authorized' &&
    violation.path === 'src/export/serializer.mjs'));
});

test('authority must bind the exact audited baseline', () => {
  const input = approvedAuditFixInput();
  input.authorization.baselineSnapshot = 'snapshot:different-owner-approval';
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(result.authorization.baselineStatus, 'mismatch');
  assert.ok(result.violations.some((violation) =>
    violation.code === 'authorization.baseline-mismatch' &&
    violation.authorizationBaselineSnapshot === 'snapshot:different-owner-approval' &&
    violation.evaluatedBaselineSnapshot === AUDITED_BASELINE));
});

test('missing fix evidence remains distinct', () => {
  const input = approvedAuditFixInput();
  input.changeSet.evidence = input.changeSet.evidence.filter(({id}) => id !== 'export-regression');
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.deepEqual(evidenceById(result, 'export-regression'), {
    id: 'export-regression',
    status: 'missing',
  });
  assert.ok(result.violations.some(({code, evidenceId}) =>
    code === 'evidence.missing' && evidenceId === 'export-regression'));
});

test('failed fix evidence remains distinct', () => {
  const input = approvedAuditFixInput();
  input.changeSet.evidence.find(({id}) => id === 'export-regression').result = 'fail';
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'export-regression').status, 'failed');
  assert.ok(result.violations.some(({code, evidenceId}) =>
    code === 'evidence.failed' && evidenceId === 'export-regression'));
});

test('stale fix evidence remains distinct and result-bound', () => {
  const input = approvedAuditFixInput();
  input.changeSet.evidence.find(({id}) => id === 'export-regression').resultSnapshot = AUDITED_BASELINE;
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'export-regression').status, 'stale');
  assert.ok(result.violations.some((violation) =>
    violation.code === 'evidence.stale' &&
    violation.evidenceId === 'export-regression' &&
    violation.suppliedResultSnapshot === AUDITED_BASELINE &&
    violation.evaluatedResultSnapshot === FIX_RESULT));
});

test('fix changes invalidate affected finding and area claims', () => {
  const result = evaluate(approvedAuditFixInput());

  assert.deepEqual(claimById(result, 'audit:finding:AUD-017:open'), {
    evaluatedSnapshot: FIX_RESULT,
    id: 'audit:finding:AUD-017:open',
    matchedPaths: ['src/export/serializer.mjs', 'test/export/serializer.test.mjs'],
    reasons: ['path-dependency-changed'],
    sourceSnapshot: AUDITED_BASELINE,
    status: 'invalidated',
  });
  assert.deepEqual(claimById(result, 'audit:area:export-processing:reviewed'), {
    evaluatedSnapshot: FIX_RESULT,
    id: 'audit:area:export-processing:reviewed',
    matchedPaths: ['src/export/serializer.mjs', 'test/export/serializer.test.mjs'],
    reasons: ['path-dependency-changed'],
    sourceSnapshot: AUDITED_BASELINE,
    status: 'invalidated',
  });
});

test('unaffected audit-area claim carries forward through the coherent fix transition', () => {
  const result = evaluate(approvedAuditFixInput());
  const claim = claimById(result, 'audit:area:permissions:closed');

  assert.equal(claim.status, 'current');
  assert.deepEqual(claim.matchedPaths, []);
  assert.deepEqual(claim.reasons, ['carried-forward']);
  assert.equal(claim.sourceSnapshot, AUDITED_BASELINE);
  assert.equal(claim.evaluatedSnapshot, FIX_RESULT);
});

test('kernel acceptance is only fix-result eligibility and grants no audit or identity semantics', () => {
  const lifecycle = {
    findingDisposition: 'fix-reported',
    areaState: 'awaiting-main-audit-revalidation',
    auditClosed: false,
    releaseApproved: false,
    ownerAuthenticated: false,
    executionProvenanceAuthenticated: false,
  };
  const result = evaluate(approvedAuditFixInput());

  assert.equal(result.decision, 'accept');
  for (const field of [
    'findingDisposition',
    'areaState',
    'auditClosed',
    'releaseApproved',
    'ownerAuthenticated',
    'executionProvenanceAuthenticated',
    'mode',
    'findingAdmission',
    'severity',
  ]) {
    assert.equal(Object.hasOwn(result, field), false, field);
  }
  assert.deepEqual(lifecycle, {
    findingDisposition: 'fix-reported',
    areaState: 'awaiting-main-audit-revalidation',
    auditClosed: false,
    releaseApproved: false,
    ownerAuthenticated: false,
    executionProvenanceAuthenticated: false,
  });
});
