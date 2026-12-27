/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import test from 'node:test';

import {evaluate} from '@proof-carrying-workflows/kernel';

const BASELINE = 'snapshot:base123';
const RESULT = 'snapshot:result456';

function documentationInput() {
  return {
    repositoryState: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: RESULT,
    },
    authorization: {
      version: '1',
      id: 'authorization:docs-export-update',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [
        {kind: 'glob', value: 'docs/guides/**'},
        {kind: 'path', value: 'docs/navigation.json'},
        {kind: 'glob', value: 'docs/assets/**'},
      ],
      deniedPathSelectors: [
        {kind: 'glob', value: 'src/**'},
        {kind: 'glob', value: '.workflow/**'},
      ],
      allowedActions: ['add', 'modify'],
      requiredEvidence: ['format', 'link-integrity', 'navigation-schema'],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: RESULT,
      changes: [
        {action: 'modify', path: 'docs/guides/export.md'},
      ],
      evidence: [
        {id: 'format', result: 'pass', resultSnapshot: RESULT},
        {id: 'link-integrity', result: 'pass', resultSnapshot: RESULT},
        {id: 'navigation-schema', result: 'pass', resultSnapshot: RESULT},
      ],
    },
    claims: {
      version: '1',
      claims: [
        {
          id: 'docs:page:export:verified',
          state: 'current',
          snapshot: BASELINE,
          pathDependencySelectors: [
            {kind: 'path', value: 'docs/guides/export.md'},
          ],
        },
        {
          id: 'docs:source-inventory:reviewed',
          state: 'current',
          snapshot: BASELINE,
          pathDependencySelectors: [
            {kind: 'glob', value: 'src/**'},
          ],
        },
      ],
    },
  };
}

function evidenceById(result, id) {
  return result.evidence.find((record) => record.id === id);
}

function claimById(result, id) {
  return result.claims.find((claim) => claim.id === id);
}

test('authorized documentation-only update is eligible for independent revalidation', () => {
  const result = evaluate(documentationInput());

  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.violations, []);
  assert.deepEqual(result.changes, [
    {action: 'modify', path: 'docs/guides/export.md'},
  ]);
});

test('source-path edit is rejected as outside and denied to the writer', () => {
  const input = documentationInput();
  input.changeSet.changes.push({action: 'modify', path: 'src/commands/export.mjs'});
  const result = evaluate(input);
  const sourceViolations = result.violations.filter(
    (violation) => violation.path === 'src/commands/export.mjs',
  );

  assert.equal(result.decision, 'reject');
  assert.deepEqual(sourceViolations.map(({code}) => code), [
    'change.path-denied',
    'change.path-outside-authorization',
  ]);
});

test('missing documentation evidence remains distinct', () => {
  const input = documentationInput();
  input.changeSet.evidence = input.changeSet.evidence.filter(({id}) => id !== 'link-integrity');
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.deepEqual(evidenceById(result, 'link-integrity'), {
    id: 'link-integrity',
    status: 'missing',
  });
  assert.ok(result.violations.some(({code, evidenceId}) =>
    code === 'evidence.missing' && evidenceId === 'link-integrity'));
});

test('failed documentation evidence remains distinct', () => {
  const input = documentationInput();
  input.changeSet.evidence.find(({id}) => id === 'link-integrity').result = 'fail';
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'link-integrity').status, 'failed');
  assert.ok(result.violations.some(({code, evidenceId}) =>
    code === 'evidence.failed' && evidenceId === 'link-integrity'));
});

test('stale documentation evidence remains distinct and result-bound', () => {
  const input = documentationInput();
  input.changeSet.evidence.find(({id}) => id === 'link-integrity').resultSnapshot = BASELINE;
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'link-integrity').status, 'stale');
  assert.ok(result.violations.some((violation) =>
    violation.code === 'evidence.stale' &&
    violation.evidenceId === 'link-integrity' &&
    violation.suppliedResultSnapshot === BASELINE &&
    violation.evaluatedResultSnapshot === RESULT));
});

test('changed documentation page invalidates its baseline verification claim', () => {
  const result = evaluate(documentationInput());
  const claim = claimById(result, 'docs:page:export:verified');

  assert.equal(claim.status, 'invalidated');
  assert.deepEqual(claim.matchedPaths, ['docs/guides/export.md']);
  assert.deepEqual(claim.reasons, ['path-dependency-changed']);
});

test('unaffected source-inventory claim carries through the coherent transition', () => {
  const result = evaluate(documentationInput());
  const claim = claimById(result, 'docs:source-inventory:reviewed');

  assert.equal(claim.status, 'current');
  assert.deepEqual(claim.matchedPaths, []);
  assert.deepEqual(claim.reasons, ['carried-forward']);
  assert.equal(claim.sourceSnapshot, BASELINE);
  assert.equal(claim.evaluatedSnapshot, RESULT);
});

test('kernel acceptance does not equal documentation closure', () => {
  const lifecycle = {
    documentationCurrent: false,
    state: 'awaiting-independent-revalidation',
  };
  const result = evaluate(documentationInput());

  assert.equal(result.decision, 'accept');
  assert.equal(Object.hasOwn(result, 'documentationCurrent'), false);
  assert.deepEqual(lifecycle, {
    documentationCurrent: false,
    state: 'awaiting-independent-revalidation',
  });
});

test('authorized source trigger invalidates dependent documentation coverage at S1', () => {
  const sourceResult = 'snapshot:source456';
  const trigger = {
    repositoryState: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: sourceResult,
    },
    authorization: {
      version: '1',
      id: 'authorization:product-export-change',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [{kind: 'glob', value: 'src/**'}],
      deniedPathSelectors: [{kind: 'glob', value: 'docs/**'}],
      allowedActions: ['modify'],
      requiredEvidence: [],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: sourceResult,
      changes: [{action: 'modify', path: 'src/commands/export.mjs'}],
      evidence: [],
    },
    claims: {
      version: '1',
      claims: [{
        id: 'docs:coverage:export',
        state: 'current',
        snapshot: BASELINE,
        pathDependencySelectors: [{kind: 'path', value: 'src/commands/export.mjs'}],
      }],
    },
  };

  const result = evaluate(trigger);
  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.changes, [
    {action: 'modify', path: 'src/commands/export.mjs'},
  ]);
  assert.deepEqual(claimById(result, 'docs:coverage:export'), {
    evaluatedSnapshot: sourceResult,
    id: 'docs:coverage:export',
    matchedPaths: ['src/commands/export.mjs'],
    reasons: ['path-dependency-changed'],
    sourceSnapshot: BASELINE,
    status: 'invalidated',
  });
});

test('docs-only correction uses a new S1-bound source-denied writer transition', () => {
  const sourceResult = 'snapshot:source456';
  const correctionResult = 'snapshot:docs789';
  const correction = documentationInput();
  correction.repositoryState.baselineSnapshot = sourceResult;
  correction.repositoryState.resultSnapshot = correctionResult;
  correction.authorization.baselineSnapshot = sourceResult;
  correction.changeSet.baselineSnapshot = sourceResult;
  correction.changeSet.resultSnapshot = correctionResult;
  correction.changeSet.evidence.forEach((record) => {
    record.resultSnapshot = correctionResult;
  });
  correction.claims.claims.forEach((claim) => {
    claim.snapshot = sourceResult;
  });

  const result = evaluate(correction);
  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.transition, {
    baselineSnapshot: sourceResult,
    resultSnapshot: correctionResult,
  });
  assert.deepEqual(result.changes, [
    {action: 'modify', path: 'docs/guides/export.md'},
  ]);
  assert.equal(result.changes.some(({path}) => path.startsWith('src/')), false);
  assert.equal(result.authorization.baselineSnapshot, sourceResult);
  assert.equal(claimById(result, 'docs:source-inventory:reviewed').status, 'current');
});
