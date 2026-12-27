/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function text(path) {
  return readFile(join(PACKAGE_ROOT, path), 'utf8');
}

async function tsvHeaders(path) {
  const source = await text(path);
  return source.trimEnd().split('\n', 1)[0].split('\t');
}

function markdownHeadings(source) {
  return new Set(source.split('\n').flatMap((line) => {
    const match = /^#{1,6}\s+(.+)$/u.exec(line);
    return match === null ? [] : [match[1]];
  }));
}

test('structured release contract binds modes, roles, operations, and real record headings', async () => {
  const contract = JSON.parse(await text('contract.json'));
  assert.deepEqual(Object.keys(contract), [
    'format', 'version', 'modes', 'roles', 'operations', 'coordination',
    'classificationModel', 'distributionChannelModel', 'targetScopedReadiness',
    'multiChannelAuthority', 'positioningAuthority', 'blockedStateLifecycle', 'records',
    'candidateIdentity', 'releaseVersionResolution', 'candidateCommitBinding', 'releaseIdentityModel',
    'releaseExecutionPlan', 'releaseChainReconciliation', 'stagedChannelReconciliation',
    'artifactDerivation', 'extensionModel',
    'transitionModel', 'evidenceExecution', 'compatibilityEvidence',
    'canonicalRunnerCurrentness', 'evidenceReuse', 'stagedChannelEvidenceReuse',
    'lifecycleRecordAuthority', 'lifecycleStatus',
    'publicationBoundary', 'accountabilityBoundary', 'productBoundary',
  ]);
  assert.equal(contract.format, 'proof-carrying-workflows.release-contract');
  assert.equal(contract.version, '1');
  assert.deepEqual(contract.modes, [
    'report-only-readiness-audit',
    'package-release-preparation',
    'prerelease-candidate-preparation',
    'first-public-distribution-preparation',
    'metadata-only-update',
    'post-publication-verification',
  ]);
  assert.deepEqual(contract.roles, [
    'coordinator', 'authority-issuer', 'discovery-session', 'positioning-writer', 'release-preparation-writer',
    'release-generated-automation', 'authorized-release-adjustment-writer',
    'main-release-validator', 'commit-integration-authority', 'publication-authority-issuer',
    'authorized-publisher', 'post-publication-validator',
  ]);
  assert.deepEqual(contract.operations.map(({id}) => id), [
    'coordinate', 'audit', 'prepare-positioning', 'prepare-package', 'prepare-prerelease', 'prepare-first-public',
    'prepare-metadata-only', 'prepare-change-triggered', 'write', 'revalidate',
    'verify-and-bind-post-commit', 'authorize-publication', 'publish', 'verify-post-publication',
  ]);
  assert.equal(contract.coordination.singleVisibleLead, true);
  assert.equal(contract.coordination.leadRole, 'coordinator');
  assert.equal(contract.coordination.reusesEstablishedPcwCoordinationModel, true);
  assert.equal(contract.coordination.routingAndStateAuthorityOnly, true);
  assert.deepEqual(contract.coordination.owns, [
    'routing', 'authority-envelopes', 'assignment-state', 'writable-lease-state',
    'returned-handoffs', 'recovery', 'exactly-one-next-action',
  ]);
  assert.deepEqual(contract.coordination.cannot, [
    'write-release-candidate', 'validate-readiness', 'accept-own-work',
    'accept-validation-result-independently', 'authorize-publication', 'publish',
    'make-release-decision', 'manufacture-proof',
  ]);
  assert.equal(contract.coordination.exactlyOneNextAction, true);
  assert.equal(contract.coordination.writableLease.maximumPerTargetWorktree, 1);
  assert.equal(contract.coordination.writableLease.writerAndValidatorIndependent, true);
  assert.deepEqual(contract.coordination.postCommitRouting, {
    continuationEventRoutesAutomatically: true,
    operation: 'verify-and-bind-post-commit',
    assignedRole: 'main-release-validator',
    ownerManagedSessionOrPromptRequired: false,
    coordinatorMaySelfValidateOrAccept: false,
    validatorMayRecordVerifiedLifecycleResult: true,
  });
  for (const operation of contract.operations) {
    assert.equal((await text(operation.prompt)).length > 0, true, operation.id);
  }
  for (const record of contract.records) {
    const headings = markdownHeadings(await text(record.template));
    for (const heading of record.requiredHeadings) {
      assert.equal(headings.has(heading), true, `${record.id}: ${heading}`);
    }
  }
});

test('release execution and transition records expose complete authority and identity fields', async () => {
  const contract = JSON.parse(await text('contract.json'));
  const transitionHeaders = await tsvHeaders('templates/release-chain-transitions.tsv');
  assert.equal(contract.releaseIdentityModel.distinctIdentities.length, 11);
  assert.equal(contract.releaseIdentityModel.candidateCommitMustRemainCurrentHead, false);
  assert.equal(contract.releaseExecutionPlan.durableAndImmutableBeforeExecution, true);
  assert.equal(contract.releaseExecutionPlan.undeclaredTransitionStopsClosed, true);
  assert.equal(contract.releaseChainReconciliation.currentHeadAssumedCandidate, false);
  assert.equal(contract.releaseChainReconciliation.successfulRecoveryReconcilesDurableRecordsAutomatically, true);
  assert.equal(contract.releaseChainReconciliation.staleAwaitingStateAfterProvenPublicationAllowed, false);
  for (const required of [
    'sequence', 'target_id', 'transition_type', 'assignment_id', 'actor_or_adapter_identity',
    'authority_envelope_id', 'before_identity', 'after_identity',
    'changed_paths_and_modes', 'transformation_purpose', 'checks_and_evidence',
    'downstream_invalidation', 'disposition',
  ]) assert.equal(transitionHeaders.includes(required), true, required);
});

test('package-content ledger can inventory every entry and its rule disposition', async () => {
  const headers = await tsvHeaders('templates/package-content-entry-inventory.tsv');
  for (const required of [
    'artifact_id',
    'entry_path',
    'entry_type',
    'byte_size',
    'byte_digest',
    'generated_or_authored',
    'source_input_ids',
    'matched_allow_rule',
    'matched_deny_rule',
    'disposition',
    'verification_evidence_id',
  ]) {
    assert.equal(headers.includes(required), true, required);
  }
});

test('dependency ledger exposes transitive derivation and minimum-floor proof', async () => {
  const headers = await tsvHeaders('templates/dependency-effective-floor-ledger.tsv');
  for (const required of [
    'direct_declared_floor',
    'resolved_version',
    'transitive_constraint_source',
    'transitive_constraint_path',
    'transitive_effective_floor',
    'optional_or_peer_policy',
    'platform_or_environment_floor',
    'channel_constraint',
    'security_or_governing_policy_authority',
    'computed_overall_effective_floor',
    'minimum_resolution_input',
    'minimum_floor_test_evidence',
  ]) {
    assert.equal(headers.includes(required), true, required);
  }
});

test('structured candidate identity keeps artifacts downstream and snapshot-bound', async () => {
  const contract = JSON.parse(await text('contract.json'));
  const artifactHeaders = await tsvHeaders('templates/build-artifact-package-content-inventory.tsv');
  const supportHeaders = await tsvHeaders('templates/support-compatibility-matrix.tsv');
  const scenarioHeaders = await tsvHeaders('templates/lifecycle-scenario-matrix.tsv');

  assert.equal(contract.candidateIdentity.mutableNamesSufficient, false);
  assert.ok(contract.candidateIdentity.sourceIdentityRequiredFields.includes('support-compatibility-requirement-profile-digest'));
  assert.ok(contract.candidateIdentity.finalIdentityRequiredFields.includes('artifact-inventory-digest'));
  assert.equal(contract.artifactDerivation.bindsToCandidateSourceIdentity, true);
  assert.equal(contract.artifactDerivation.requiresCompleteInventoryAndByteDigests, true);
  assert.equal(contract.artifactDerivation.requiresPostBuildSourceRecapture, true);
  assert.equal(contract.artifactDerivation.candidateMutationMakesArtifactsStale, true);
  assert.equal(artifactHeaders.includes('candidate_source_identity'), true);
  assert.equal(artifactHeaders.includes('final_release_candidate_identity'), false);
  assert.equal(artifactHeaders.includes('candidate_identity'), false);
  assert.equal(supportHeaders.includes('support_requirement_profile_digest'), true);
  assert.equal(supportHeaders.includes('candidate_source_identity'), true);
  assert.equal(supportHeaders.includes('final_release_candidate_identity'), false);
  assert.equal(scenarioHeaders.includes('candidate_source_identity'), true);
  assert.equal(scenarioHeaders.includes('final_release_candidate_identity'), false);
});

test('structured lifecycle contract makes readiness immutable and publication one-way', async () => {
  const contract = JSON.parse(await text('contract.json'));
  assert.deepEqual(contract.lifecycleStatus.separateStates, [
    'release-ready', 'publication-authorized', 'published', 'post-publication-verified',
  ]);
  assert.equal(contract.lifecycleStatus.readinessAuthorityRole, 'main-release-validator');
  assert.equal(contract.lifecycleStatus.immutableReadinessRecord, true);
  assert.equal(contract.lifecycleStatus.candidateMutationInvalidatesReadiness, true);
  assert.equal(contract.publicationBoundary.readinessAuthorizesPublication, false);
  assert.equal(contract.publicationBoundary.requiresSeparateExplicitAuthority, true);
  assert.equal(contract.publicationBoundary.publicationRecordReferencesReadinessOneWay, true);
  assert.equal(contract.publicationBoundary.postPublicationRecordReferencesReadinessAndPublicationOneWay, true);
  assert.equal(contract.publicationBoundary.laterRecordsMayRewriteReadiness, false);
  assert.equal(contract.accountabilityBoundary.rolesAuthenticated, false);
  assert.equal(contract.accountabilityBoundary.containsTools, false);
});

test('safe evidence contract distinguishes failed checks from broken runners', async () => {
  const {evidenceExecution} = JSON.parse(await text('contract.json'));

  assert.deepEqual(evidenceExecution.planRequirements, [
    'externally-supplied',
    'finite',
    'immutable',
    'hash-pinned-where-supported',
    'exact-executable-identity',
    'exact-argv',
    'exact-environment',
    'bounded-working-boundary',
    'closed-stdin',
    'timeout',
    'combined-output-limit',
    'expected-classification',
    'candidate-result-snapshot',
    'cleanup-ownership',
  ]);
  assert.equal(evidenceExecution.implicitShellAllowed, false);
  assert.deepEqual(evidenceExecution.outcomes, {
    'ordinary-nonzero-exit': 'failed-check-record',
    'launch-failure': 'broken-runner-no-check-record',
    'wrong-executable': 'broken-runner-no-check-record',
    'timeout-without-declared-result': 'broken-runner-no-check-record',
    'output-limit-exceeded': 'broken-runner-no-check-record',
    interruption: 'broken-runner-no-check-record',
    'candidate-mutation': 'broken-runner-no-check-record',
    'cleanup-not-guaranteed': 'broken-runner-no-check-record',
  });
  assert.deepEqual(evidenceExecution.cleanupRequiredOutcomes, [
    'success',
    'ordinary-failure',
    'infrastructure-failure',
    'timeout',
    'interruption',
  ]);
});

test('release contract requires candidate-bound version resolution and API consistency', async () => {
  const contract = JSON.parse(await text('contract.json'));
  assert.equal(contract.releaseVersionResolution.strategySelectionAuthority, 'explicit-adopter-profile-only');
  assert.deepEqual(contract.releaseVersionResolution.resultAuthorities, ['projected', 'authoritative']);
  assert.equal(contract.releaseVersionResolution.projectionMayClaimAuthoritative, false);
  assert.equal(contract.releaseVersionResolution.apiConsistency.conflictResult, 'HOLD');
  assert.equal(contract.releaseVersionResolution.apiConsistency.unchangedHistoricalRewriteCandidate, false);
});
