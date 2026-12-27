/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

import {evaluate} from '@proof-carrying-workflows/kernel';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = 'snapshot:base123';
const RESULT = 'snapshot:result789';

function localizationInput() {
  return {
    repositoryState: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: RESULT,
    },
    authorization: {
      version: '1',
      id: 'authorization:aurora-export-fix',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [
        {kind: 'path', value: 'locales/aurora/messages.json'},
        {kind: 'glob', value: 'locales/aurora/fragments/**'},
      ],
      deniedPathSelectors: [
        {kind: 'glob', value: 'product/**'},
        {kind: 'glob', value: 'policy/**'},
        {kind: 'glob', value: '.workflow/**'},
      ],
      allowedActions: ['add', 'modify'],
      requiredEvidence: ['resource-structure', 'token-preservation'],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: RESULT,
      changes: [
        {action: 'modify', path: 'locales/aurora/messages.json'},
      ],
      evidence: [
        {id: 'resource-structure', result: 'pass', resultSnapshot: RESULT},
        {id: 'token-preservation', result: 'pass', resultSnapshot: RESULT},
      ],
    },
    claims: {
      version: '1',
      claims: [
        {
          id: 'localization:aurora:export-complete:semantic',
          state: 'current',
          snapshot: BASELINE,
          pathDependencySelectors: [
            {kind: 'path', value: 'locales/aurora/messages.json'},
            {kind: 'path', value: 'product/messages.json'},
          ],
        },
        {
          id: 'localization:ember:coverage',
          state: 'current',
          snapshot: BASELINE,
          pathDependencySelectors: [
            {kind: 'path', value: 'locales/ember/messages.json'},
            {kind: 'path', value: 'product/ember-schema.json'},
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

test('authorized locale-only update is eligible for independent revalidation', () => {
  const result = evaluate(localizationInput());
  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.violations, []);
});

test('product/source edit is denied and outside localization writer authority', () => {
  const input = localizationInput();
  input.changeSet.changes.push({action: 'modify', path: 'product/messages.json'});
  const result = evaluate(input);
  const violations = result.violations.filter(({path}) => path === 'product/messages.json');

  assert.equal(result.decision, 'reject');
  assert.deepEqual(violations.map(({code}) => code), [
    'change.path-denied',
    'change.path-outside-authorization',
  ]);
});

test('missing structural evidence remains distinct', () => {
  const input = localizationInput();
  input.changeSet.evidence = input.changeSet.evidence.filter(({id}) => id !== 'token-preservation');
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.deepEqual(evidenceById(result, 'token-preservation'), {
    id: 'token-preservation',
    status: 'missing',
  });
});

test('failed structural evidence remains distinct', () => {
  const input = localizationInput();
  input.changeSet.evidence.find(({id}) => id === 'token-preservation').result = 'fail';
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'token-preservation').status, 'failed');
});

test('stale structural evidence remains distinct and result-bound', () => {
  const input = localizationInput();
  input.changeSet.evidence.find(({id}) => id === 'token-preservation').resultSnapshot = BASELINE;
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'token-preservation').status, 'stale');
});

test('changed locale value invalidates its semantic claim', () => {
  const result = evaluate(localizationInput());
  const claim = claimById(result, 'localization:aurora:export-complete:semantic');

  assert.equal(claim.status, 'invalidated');
  assert.deepEqual(claim.matchedPaths, ['locales/aurora/messages.json']);
});

test('unaffected locale coverage claim carries through a coherent transition', () => {
  const result = evaluate(localizationInput());
  const claim = claimById(result, 'localization:ember:coverage');

  assert.equal(claim.status, 'current');
  assert.deepEqual(claim.reasons, ['carried-forward']);
  assert.equal(claim.evaluatedSnapshot, RESULT);
});

test('owning source trigger S0 to S1 accepts under supplied authority and invalidates localization', () => {
  const sourceResult = 'snapshot:source456';
  const trigger = {
    repositoryState: {version: '1', baselineSnapshot: BASELINE, resultSnapshot: sourceResult},
    authorization: {
      version: '1',
      id: 'authorization:owning-product-message-change',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [{kind: 'glob', value: 'product/**'}],
      deniedPathSelectors: [{kind: 'glob', value: 'locales/**'}],
      allowedActions: ['modify'],
      requiredEvidence: [],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: sourceResult,
      changes: [{action: 'modify', path: 'product/messages.json'}],
      evidence: [],
    },
    claims: {
      version: '1',
      claims: [{
        id: 'localization:aurora:export-complete:coverage',
        state: 'current',
        snapshot: BASELINE,
        pathDependencySelectors: [{kind: 'path', value: 'product/messages.json'}],
      }],
    },
  };

  const result = evaluate(trigger);
  assert.equal(result.decision, 'accept');
  assert.equal(claimById(result, 'localization:aurora:export-complete:coverage').status, 'invalidated');
});

test('S1 to S2 correction uses a new S1-bound source-denied locale-only authority', () => {
  const sourceResult = 'snapshot:source456';
  const correctionResult = 'snapshot:locale999';
  const correction = localizationInput();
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
  assert.equal(result.changes.every(({path}) => path.startsWith('locales/')), true);
  assert.equal(result.authorization.baselineSnapshot, sourceResult);
});

test('coherent no-change S1 to S1 record does not invent a correction', () => {
  const checkpoint = 'snapshot:source456';
  const input = localizationInput();
  input.repositoryState.baselineSnapshot = checkpoint;
  input.repositoryState.resultSnapshot = checkpoint;
  input.authorization.baselineSnapshot = checkpoint;
  input.authorization.requiredEvidence = [];
  input.changeSet.baselineSnapshot = checkpoint;
  input.changeSet.resultSnapshot = checkpoint;
  input.changeSet.changes = [];
  input.changeSet.evidence = [];
  input.claims.claims.forEach((claim) => {
    claim.snapshot = checkpoint;
  });

  const result = evaluate(input);
  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.changes, []);
  assert.equal(result.claims.every(({status}) => status === 'current'), true);
});

test('kernel acceptance does not establish localization currentness or semantic quality', () => {
  const lifecycle = {localizationCurrent: false, state: 'awaiting-independent-revalidation'};
  const result = evaluate(localizationInput());

  assert.equal(result.decision, 'accept');
  assert.equal(Object.hasOwn(result, 'localizationCurrent'), false);
  assert.deepEqual(lifecycle, {
    localizationCurrent: false,
    state: 'awaiting-independent-revalidation',
  });
});

test('locale profile is adopter-configurable and has no fixed-count contract', async () => {
  const profile = {
    sourceLocales: ['source'],
    requiredLocales: ['aurora', 'ember'],
    optionalLocales: ['harbor'],
    intentionallyExcludedLocales: ['summit'],
  };
  const contract = JSON.parse(await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'));

  assert.deepEqual(profile.requiredLocales, ['aurora', 'ember']);
  assert.equal(contract.portability.localeCountFixed, false);
  assert.equal(Object.hasOwn(contract, 'locales'), false);
});

test('portable contract requires two transitions and tool-neutral semantic review', async () => {
  const contract = JSON.parse(await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'));
  assert.deepEqual(contract.transitionModel, {
    owningTrigger: 'S0-to-S1',
    localizationCorrection: 'S1-to-S2',
    noCorrection: 'S1-to-S1-coherent-empty',
    correctionDeniesSource: true,
  });
  assert.deepEqual(contract.semanticReview.qualifiedReviewerKinds, ['human', 'automated-system']);
  assert.equal(contract.kernelDecision.establishesLifecycleCurrentness, false);
});
