/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const json = async (path) => JSON.parse(await readFile(join(ROOT, path), 'utf8'));
const text = async (path) => readFile(join(ROOT, path), 'utf8');

test('release classification keeps all staged channel dimensions independent', async () => {
  const {classificationModel: model} = await json('contract.json');
  assert.deepEqual(model.independentDimensions, [
    'release-package-or-artifact-intent',
    'declared-distribution-channels',
    'channel-applicability',
    'channel-publication-lifecycle-when-applicable',
    'selected-publication-targets',
    'governing-operation-scope',
    'readiness-per-selected-target',
    'unselected-applicable-channel-obligations',
    'final-operation-and-channel-states',
  ]);
  assert.equal(model.publicationStatusEvaluatedOnlyAfterApplicable, true);
  assert.equal(model.absenceOfPublicationEvidenceProvesApplicability, false);
  assert.equal(model.packagePublicationHistoryProvesChannelPublication, false);
});

test('non-channel, pre-public, public normal, listing update, and unknown cases stay distinct', async () => {
  const cases = await json('examples/applicability-and-positioning-regressions.json');
  assert.equal(cases.nonChannel.positioningReady, 'not-applicable');
  assert.equal(cases.nonChannel.releaseReady, 'yes');
  assert.equal(cases.applicablePrePublic.governingScope, 'first-public-distribution-preparation');
  assert.equal(cases.applicablePrePublic.canonicalReadinessRecordCreatedBeforePositioning, true);
  assert.equal(cases.applicablePrePublic.provisionalPositioningStopsLaterWork, true);
  assert.equal(cases.applicablePrePublic.completedPositioningLeavesPackageBlocker, true);
  assert.equal(cases.publicNormal.distributionPreparation, 'not-applicable');
  assert.equal(cases.publicMetadataUpdate.positioningReady, 'yes-or-no-not-na');
  assert.equal(cases.unknownApplicability.guessedClassification, false);
  assert.equal(cases.unknownApplicability.nextActions, 1);
});

test('positioning authority is owner-controlled and separate from readiness', async () => {
  const contract = await json('contract.json');
  assert.equal(contract.positioningAuthority.onlyExplicitOwnerDecisionsAccepted, true);
  assert.equal(contract.positioningAuthority.providerOrBackgroundEvidenceGrantsDecisionAuthority, false);
  assert.equal(contract.positioningAuthority.writerMayEditLifecycleReadinessRecord, false);
  assert.equal(contract.positioningAuthority.writerMayValidateOrCloseReadiness, false);
  assert.equal(contract.blockedStateLifecycle.coordinatorOwnsReadinessRecordReconciliation, true);
  assert.deepEqual(contract.blockedStateLifecycle.duplicateDispatchForbiddenWhile, ['DISPATCHED', 'RUNNING']);
  const prompt = await text('prompts/prepare-positioning.md');
  assert.match(prompt, /one exact decision at a time/u);
  assert.match(prompt, /Provider tools and background evidence do not grant decision authority/u);
});

test('restart recovery reconstructs the positioning next action from durable state', async () => {
  const contract = await json('contract.json');
  assert.equal(contract.blockedStateLifecycle.coordinatorResumesFromCanonicalState, true);
  assert.equal(contract.blockedStateLifecycle.ownerRoutesHistoricalSessions, false);
  assert.equal(contract.coordination.exactlyOneNextAction, true);
  assert.deepEqual(contract.coordination.duplicateDispatchForbiddenWhile, ['DISPATCHED', 'RUNNING']);
});
