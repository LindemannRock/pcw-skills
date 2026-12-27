/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function fixture() {
  return JSON.parse(await readFile(
    join(PACKAGE_ROOT, 'examples/release-chain-reconciliation-regressions.json'),
    'utf8',
  ));
}

async function contract() {
  return JSON.parse(await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'));
}

function reject(reason) {
  return {accepted: false, reason};
}

function same(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

function reconcileAdvanced(plan, observed) {
  if (!observed.durableStatePresent || observed.usesChatHistory) {
    return reject('durable-recovery-state-required');
  }
  if (observed.dispatchRequested && ['DISPATCHED', 'RUNNING', 'ACCEPTED'].includes(observed.operationState)) {
    return reject('duplicate-dispatch-forbidden');
  }
  if (observed.approvalTiming !== 'before' || plan.approvals.some(({timing}) => timing !== 'before')) {
    return reject('retroactive-approval-forbidden');
  }
  if (!observed.releaseAncestry.includes(plan.candidateIdentity.commit)) {
    return reject('candidate-not-in-declared-release-ancestry');
  }
  if (!same(observed.candidateProof, plan.candidateIdentity)) {
    return reject('candidate-identity-mismatch');
  }
  if (observed.transitions.length !== plan.expectedTransitions.length) {
    return reject('undeclared-transition');
  }

  for (let index = 0; index < plan.expectedTransitions.length; index += 1) {
    const expected = plan.expectedTransitions[index];
    const actual = observed.transitions[index];
    if (actual.id !== expected.id || actual.type !== expected.type) return reject('undeclared-transition');
    const assignment = plan.assignments[expected.assignment];
    if (
      actual.assignment !== expected.assignment
      || actual.actor !== assignment.actor
      || actual.adapter !== assignment.adapter
      || actual.authority !== assignment.authority
    ) return reject('transition-assignment-mismatch');
    if (actual.before !== expected.before || actual.after !== expected.after) {
      return reject('transition-identity-mismatch');
    }
    if (!same(actual.pathsAndModes, expected.pathsAndModes)) {
      return reject('transition-path-mode-mismatch');
    }
    if (actual.purpose !== expected.purpose) return reject('transition-purpose-mismatch');
    if (!same(actual.checks, expected.checks)) return reject('transition-check-mismatch');
    if (!same(actual.invalidation, expected.invalidation)) {
      return reject('transition-invalidation-mismatch');
    }
  }

  if (observed.integration.strategy !== plan.integrationStrategy) {
    return reject('integration-strategy-mismatch');
  }
  if (observed.integration.identity !== observed.currentHead) {
    return reject('integration-identity-mismatch');
  }
  if (!observed.integration.parents.includes(plan.candidateIdentity.commit)) {
    return reject('candidate-not-in-declared-release-ancestry');
  }
  if (!same(observed.immutableReference, {
    identity: plan.immutableReferencePolicy.identity,
    target: plan.immutableReferencePolicy.target,
  })) return reject('immutable-reference-target-mismatch');
  if (!same(observed.artifact, {
    identity: plan.artifactRequirements.identity,
    source: plan.artifactRequirements.source,
    manifestDigest: plan.artifactRequirements.manifestDigest,
    byteDigest: plan.artifactRequirements.byteDigest,
    packageBoundaryDigest: plan.artifactRequirements.packageBoundaryDigest,
  })) return reject('artifact-identity-mismatch');
  if (!same(observed.publication, {
    identity: plan.publicationRequirements.identity,
    version: plan.publicationRequirements.version,
    sourceReference: plan.publicationRequirements.sourceReference,
    artifactByteDigest: plan.publicationRequirements.artifactByteDigest,
    status: plan.publicationRequirements.status,
  })) return reject('publication-source-mismatch');

  const transitionActors = new Set(observed.transitions.map(({actor}) => actor));
  if (transitionActors.has(observed.validator)) return reject('validator-not-independent');
  if (!observed.autoReconcileDurableRecords) {
    return reject('durable-record-reconciliation-required');
  }
  if (
    !plan.evidenceReuse.runtimePackageBytesUnchanged
    || !plan.evidenceReuse.dependencyResolutionUnchanged
    || !plan.evidenceReuse.artifactCompositionVerified
  ) return reject('evidence-revalidation-required');

  return {
    accepted: true,
    candidateCurrentHead: observed.currentHead === plan.candidateIdentity.commit,
    finalIntegrationIdentity: observed.integration.identity,
    immutableReferenceIdentity: observed.immutableReference.identity,
    artifactIdentity: observed.artifact.identity,
    publicationIdentity: observed.publication.identity,
    releaseStatus: 'released-current',
    reconciledDurableRecords: Object.fromEntries(
      Object.keys(observed.durableRecords).map((id) => [id, 'released-current']),
    ),
    reusedPackageGates: true,
    completePackageGateReruns: 0,
    nextAction: null,
  };
}

function negativeObserved(base, id) {
  const observed = structuredClone(base);
  switch (id) {
    case 'candidate-missing-from-release-ancestry':
      observed.releaseAncestry = observed.releaseAncestry.filter((identity) => identity !== 'commit:candidate-owner');
      break;
    case 'candidate-tree-path-mode-digest-mismatch':
      observed.candidateProof.tree = 'tree:mismatch';
      break;
    case 'unexpected-runtime-source-commit':
      observed.transitions.splice(3, 0, {
        id: 'transition:unexpected-runtime',
        type: 'source-change',
        assignment: 'unknown',
        actor: 'unknown:writer',
        adapter: 'adapter:repository',
        authority: 'authority:none',
        before: 'commit:metadata-adjustment',
        after: 'commit:unexpected-runtime',
        pathsAndModes: [{path: 'product/runtime.mjs', mode: 'file'}],
        purpose: 'unexpected-source-change',
        checks: [],
        invalidation: ['all-package-evidence'],
      });
      break;
    case 'undeclared-metadata-rewrite':
      observed.transitions[2].purpose = 'rewrite-release-notes';
      break;
    case 'declared-transformation-extra-path':
      observed.transitions[2].pathsAndModes.push({path: 'package/manifest.json', mode: 'file'});
      break;
    case 'generated-metadata-wrong-assignment-adapter':
      observed.transitions[1].adapter = 'adapter:unassigned-generator';
      break;
    case 'integration-strategy-mismatch':
      observed.integration.strategy = 'squash-integration';
      break;
    case 'immutable-reference-wrong-target':
      observed.immutableReference.target = 'commit:candidate-owner';
      break;
    case 'artifact-digest-or-manifest-mismatch':
      observed.artifact.manifestDigest = 'digest:mismatch';
      break;
    case 'publication-wrong-source':
      observed.publication.sourceReference = 'ref:unrelated';
      break;
    case 'coordinator-retroactive-approval':
      observed.approvalTiming = 'after';
      break;
    case 'implementer-self-validation':
      observed.validator = observed.transitions[1].actor;
      break;
    case 'durable-records-left-stale':
      observed.autoReconcileDurableRecords = false;
      break;
    case 'duplicate-dispatch-after-running-or-complete':
      observed.operationState = 'RUNNING';
      observed.dispatchRequested = true;
      break;
    case 'recovery-uses-chat-history':
      observed.durableStatePresent = false;
      observed.usesChatHistory = true;
      break;
    default:
      assert.fail(`unknown negative scenario: ${id}`);
  }
  return observed;
}

test('release contract separates every release identity and keeps mechanisms adopter-declared', async () => {
  const data = await fixture();
  const specification = await contract();
  assert.equal(specification.releaseIdentityModel.distinctIdentities.length, 11);
  assert.equal(specification.releaseIdentityModel.candidateCommitMustRemainCurrentHead, false);
  assert.equal(specification.releaseIdentityModel.completeReleaseRangeEqualsPreparationBatch, false);
  assert.deepEqual(
    specification.releaseChainReconciliation.integrationIdentityTransformations,
    data.supportedIdentityTransformations,
  );
  assert.equal(specification.releaseExecutionPlan.fixedProvider, false);
  assert.equal(specification.releaseExecutionPlan.fixedEcosystem, false);
  assert.equal(specification.releaseExecutionPlan.fixedForge, false);
  assert.equal(specification.releaseExecutionPlan.fixedRegistry, false);
  assert.equal(specification.releaseExecutionPlan.fixedBranchingStrategy, false);
  assert.equal(specification.releaseExecutionPlan.mechanismGrantsAuthority, false);
  assert.equal(specification.releaseExecutionPlan.retroactiveApprovalAllowed, false);
});

test('advanced-state recovery reconciles a declared generated, adjusted, integrated, and published chain', async () => {
  const {advancedState} = await fixture();
  const result = reconcileAdvanced(advancedState.plan, advancedState.observed);
  assert.deepEqual(
    Object.fromEntries(Object.entries(result).filter(([key]) => key !== 'reconciledDurableRecords')),
    advancedState.expected,
  );
  assert.deepEqual(result.reconciledDurableRecords, {
    release: 'released-current',
    audit: 'released-current',
    documentation: 'released-current',
    localization: 'released-current',
  });
});

test('advanced-state recovery rejects every undeclared, mismatched, self-approved, stale, or chat-dependent case', async () => {
  const {advancedState, negativeScenarios} = await fixture();
  for (const scenario of negativeScenarios) {
    const observed = negativeObserved(advancedState.observed, scenario.id);
    assert.deepEqual(
      reconcileAdvanced(advancedState.plan, observed),
      {accepted: false, reason: scenario.expectedReason},
      scenario.id,
    );
  }
});

test('immediate owner-commit binding remains the simple path', async () => {
  const {immediateBinding} = await fixture();
  const accepted = immediateBinding.currentHead === immediateBinding.candidateIdentity
    && immediateBinding.parentMatches
    && immediateBinding.treePathModeByteDigestMatches
    && immediateBinding.laterTransitions.length === 0;
  assert.deepEqual({
    accepted,
    path: 'immediate-owner-commit-binding',
    extraExecutionPlanDispatches: 0,
    nextAction: 'await-separate-release-authority',
  }, immediateBinding.expected);
});
