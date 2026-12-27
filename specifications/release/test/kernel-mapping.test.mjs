/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

import {evaluate} from '@proof-carrying-workflows/kernel';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BASELINE = 'snapshot:candidate-base';
const RESULT = 'snapshot:candidate-result';

function releaseInput() {
  return {
    repositoryState: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: RESULT,
    },
    authorization: {
      version: '1',
      id: 'authorization:release-owned-metadata',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [
        {kind: 'path', value: 'release/manifest.json'},
        {kind: 'glob', value: 'release/notes/**'},
      ],
      deniedPathSelectors: [
        {kind: 'glob', value: 'product/**'},
        {kind: 'glob', value: 'documentation/**'},
        {kind: 'glob', value: 'locales/**'},
        {kind: 'glob', value: 'policy/**'},
        {kind: 'glob', value: '.lifecycle/**'},
      ],
      allowedActions: ['add', 'modify'],
      requiredEvidence: ['manifest-consistency', 'package-content'],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: RESULT,
      changes: [
        {action: 'modify', path: 'release/manifest.json'},
      ],
      evidence: [
        {id: 'manifest-consistency', result: 'pass', resultSnapshot: RESULT},
        {id: 'package-content', result: 'pass', resultSnapshot: RESULT},
      ],
    },
    claims: {
      version: '1',
      claims: [
        {
          id: 'release:manifest:consistent',
          state: 'current',
          snapshot: BASELINE,
          pathDependencySelectors: [
            {kind: 'path', value: 'release/manifest.json'},
            {kind: 'path', value: 'product/engine.mjs'},
          ],
        },
        {
          id: 'release:compatibility:ember-runtime',
          state: 'current',
          snapshot: BASELINE,
          pathDependencySelectors: [
            {kind: 'path', value: 'compatibility/ember-runtime.json'},
            {kind: 'path', value: 'product/runtime-contract.json'},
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

test('authorized release-metadata-only correction is eligible for independent revalidation', () => {
  const result = evaluate(releaseInput());
  assert.equal(result.decision, 'accept');
  assert.deepEqual(result.violations, []);
});

test('product, runtime, documentation, and localization edits are rejected', () => {
  for (const path of [
    'product/engine.mjs',
    'product/runtime/adapter.mjs',
    'documentation/guide.md',
    'locales/aurora/messages.json',
  ]) {
    const input = releaseInput();
    input.changeSet.changes.push({action: 'modify', path});
    const result = evaluate(input);
    const pathViolations = result.violations.filter((violation) => violation.path === path);

    assert.equal(result.decision, 'reject', path);
    assert.deepEqual(pathViolations.map(({code}) => code), [
      'change.path-denied',
      'change.path-outside-authorization',
    ], path);
  }
});

test('missing release evidence remains distinct', () => {
  const input = releaseInput();
  input.changeSet.evidence = input.changeSet.evidence.filter(({id}) => id !== 'package-content');
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.deepEqual(evidenceById(result, 'package-content'), {
    id: 'package-content',
    status: 'missing',
  });
});

test('failed release evidence remains distinct', () => {
  const input = releaseInput();
  input.changeSet.evidence.find(({id}) => id === 'package-content').result = 'fail';
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'package-content').status, 'failed');
});

test('stale release evidence remains distinct and result-bound', () => {
  const input = releaseInput();
  input.changeSet.evidence.find(({id}) => id === 'package-content').resultSnapshot = BASELINE;
  const result = evaluate(input);

  assert.equal(result.decision, 'reject');
  assert.equal(evidenceById(result, 'package-content').status, 'stale');
});

test('changed release metadata invalidates its consistency claim', () => {
  const result = evaluate(releaseInput());
  const claim = claimById(result, 'release:manifest:consistent');

  assert.equal(claim.status, 'invalidated');
  assert.deepEqual(claim.matchedPaths, ['release/manifest.json']);
});

test('unaffected compatibility claim carries through a coherent transition', () => {
  const result = evaluate(releaseInput());
  const claim = claimById(result, 'release:compatibility:ember-runtime');

  assert.equal(claim.status, 'current');
  assert.deepEqual(claim.reasons, ['carried-forward']);
  assert.equal(claim.evaluatedSnapshot, RESULT);
});

test('owning S0 to S1 trigger accepts under supplied authority and invalidates release claim', () => {
  const sourceResult = 'snapshot:owning-trigger';
  const trigger = {
    repositoryState: {version: '1', baselineSnapshot: BASELINE, resultSnapshot: sourceResult},
    authorization: {
      version: '1',
      id: 'authorization:owning-product-change',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [{kind: 'glob', value: 'product/**'}],
      deniedPathSelectors: [{kind: 'glob', value: 'release/**'}],
      allowedActions: ['modify'],
      requiredEvidence: [],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: sourceResult,
      changes: [{action: 'modify', path: 'product/engine.mjs'}],
      evidence: [],
    },
    claims: {
      version: '1',
      claims: [{
        id: 'release:notes:product-coverage',
        state: 'current',
        snapshot: BASELINE,
        pathDependencySelectors: [{kind: 'path', value: 'product/engine.mjs'}],
      }],
    },
  };

  const result = evaluate(trigger);
  assert.equal(result.decision, 'accept');
  assert.equal(claimById(result, 'release:notes:product-coverage').status, 'invalidated');
});

test('S1 to S2 correction uses new S1-bound release-only authority', () => {
  const sourceResult = 'snapshot:owning-trigger';
  const correctionResult = 'snapshot:release-correction';
  const correction = releaseInput();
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
  assert.equal(result.authorization.baselineSnapshot, sourceResult);
  assert.equal(result.changes.every(({path}) => path.startsWith('release/')), true);
  assert.deepEqual(result.transition, {
    baselineSnapshot: sourceResult,
    resultSnapshot: correctionResult,
  });
});

test('owning trigger and release correction form one linked chain with distinct authorities', () => {
  const sourceResult = 'snapshot:owning-trigger';
  const correctionResult = 'snapshot:release-correction';
  const trigger = {
    repositoryState: {version: '1', baselineSnapshot: BASELINE, resultSnapshot: sourceResult},
    authorization: {
      version: '1',
      id: 'authorization:owning-product-change',
      baselineSnapshot: BASELINE,
      allowedPathSelectors: [{kind: 'glob', value: 'product/**'}],
      deniedPathSelectors: [{kind: 'glob', value: 'release/**'}],
      allowedActions: ['modify'],
      requiredEvidence: [],
    },
    changeSet: {
      version: '1',
      baselineSnapshot: BASELINE,
      resultSnapshot: sourceResult,
      changes: [{action: 'modify', path: 'product/engine.mjs'}],
      evidence: [],
    },
    claims: {version: '1', claims: []},
  };
  const correction = releaseInput();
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

  const triggerResult = evaluate(trigger);
  const correctionResultRecord = evaluate(correction);

  assert.equal(triggerResult.decision, 'accept');
  assert.equal(correctionResultRecord.decision, 'accept');
  assert.equal(triggerResult.transition.resultSnapshot, correctionResultRecord.transition.baselineSnapshot);
  assert.notEqual(triggerResult.authorization.id, correctionResultRecord.authorization.id);
  assert.equal(triggerResult.changes.every(({path}) => path.startsWith('product/')), true);
  assert.equal(correctionResultRecord.changes.every(({path}) => path.startsWith('release/')), true);
  assert.equal(
    correction.authorization.deniedPathSelectors.some(
      ({kind, value}) => kind === 'glob' && value === 'product/**',
    ),
    true,
  );
});

test('coherent no-change S1 to S1 record does not invent release work', () => {
  const checkpoint = 'snapshot:owning-trigger';
  const input = releaseInput();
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

test('kernel acceptance does not establish readiness or publication states', () => {
  const lifecycle = {
    releaseReady: false,
    publicationAuthorized: false,
    published: false,
    postPublicationVerified: false,
  };
  const result = evaluate(releaseInput());

  assert.equal(result.decision, 'accept');
  assert.equal(Object.hasOwn(result, 'releaseReady'), false);
  assert.equal(Object.hasOwn(result, 'publicationAuthorized'), false);
  assert.deepEqual(lifecycle, {
    releaseReady: false,
    publicationAuthorized: false,
    published: false,
    postPublicationVerified: false,
  });
});

test('release types and channels are adopter-configurable without fixed provider or catalog', async () => {
  const profile = {
    releaseTypes: ['stability-refresh', 'preview-candidate'],
    channels: ['ember-ring', 'harbor-public'],
    provider: 'adopter-declared',
  };
  const {extensionModel} = JSON.parse(await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'));

  assert.deepEqual(profile.channels, ['ember-ring', 'harbor-public']);
  assert.deepEqual(extensionModel, {
    releaseTypesAdopterDefined: true,
    channelsAdopterDefined: true,
    destinationsAdopterDefined: true,
    fixedProvider: false,
    fixedCatalog: false,
    extensionsMustPreserveInvariants: true,
  });
});

test('candidate and artifact currentness require immutable snapshot-bound derivation', async () => {
  const {candidateIdentity, artifactDerivation} = JSON.parse(
    await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'),
  );

  assert.equal(candidateIdentity.mutableNamesSufficient, false);
  assert.equal(artifactDerivation.bindsToCandidateSourceIdentity, true);
  assert.equal(artifactDerivation.derivedArtifactsIncludedInSourceIdentity, false);
  assert.equal(artifactDerivation.requiresCompleteInventoryAndByteDigests, true);
  assert.equal(artifactDerivation.requiresPostBuildSourceRecapture, true);
  assert.equal(artifactDerivation.candidateMutationMakesArtifactsStale, true);
  assert.equal(artifactDerivation.repositoryTransitionAcceptanceProvesDerivation, false);
});

test('portable contract requires two transitions and tool-neutral validation', async () => {
  const {transitionModel} = JSON.parse(await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'));

  assert.deepEqual(transitionModel, {
    changeTriggeredTransitions: ['owning:S0->S1', 'release-correction:S1->S2'],
    emptyCorrectionTransition: 'S1->S1',
    independentValidatorTypes: ['qualified-human', 'qualified-automated-system'],
    kernelAcceptanceMeaning: 'eligible-for-independent-release-revalidation',
  });
});
