/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const json = async (path) => JSON.parse(await readFile(join(ROOT, path), 'utf8'));
const cases = await json('examples/multi-channel-publication-regressions.json');
const clone = (value) => structuredClone(value);

function channel(id) {
  return {
    id,
    applicability: 'applicable',
    lifecycle: 'pending',
    destination: `destination-${id.at(-1)}`,
    obligations: [`prepare-${id}`, `validate-${id}`, `publish-${id}`],
  };
}

function completeOperation(channelIds = ['channel-a', 'channel-b']) {
  const channels = Object.fromEntries(channelIds.map((id) => [id, channel(id)]));
  const selectedTargetIds = channelIds.length === 0 ? [] : [channelIds[0]];
  const destinations = Object.fromEntries(channelIds.map((id) => [id, channels[id].destination]));
  const identities = {
    candidate: 'candidate-v1',
    dependencies: 'dependencies-v1',
    'evidence-boundary': 'boundary-v1',
    ...Object.fromEntries(channelIds.flatMap((id) => [
      [`artifact:${id}`, `artifact-${id}-v1`],
      [`metadata:${id}`, `metadata-${id}-v1`],
      [`policy:${id}`, `policy-${id}-v1`],
      [`environment:${id}`, `environment-${id}-v1`],
    ])),
  };
  return {
    operationId: 'operation-1',
    channels,
    plan: {
      declaredTargetIds: channelIds,
      destinations,
      selectedTargetIds,
      dependencies: Object.fromEntries(channelIds.map((id) => [id, []])),
    },
    selectionAuthority: {
      reference: 'owner-selection-1',
      issuerRole: 'owner',
      status: 'current',
      selectedTargetIds,
      destinations: Object.fromEntries(selectedTargetIds.map((id) => [id, destinations[id]])),
    },
    requiredSelectionAuthorityReference: 'owner-selection-1',
    readiness: Object.fromEntries(channelIds.map((id) => [id, id === selectedTargetIds[0]])),
    publicationAuthorities: Object.fromEntries(channelIds.map((id) => [id, {
      reference: `publication-${id}-1`,
      issuerRole: 'publication-authority',
      status: 'current',
      targetId: id,
      destination: destinations[id],
    }])),
    candidateValidation: true,
    identities,
    evidenceClaims: {
      'candidate-validation': {targets: channelIds, selectors: ['candidate', 'dependencies', 'evidence-boundary']},
      ...Object.fromEntries(channelIds.map((id) => [`readiness:${id}`, {
        targets: [id],
        selectors: [`artifact:${id}`, `metadata:${id}`, `policy:${id}`, `environment:${id}`],
      }])),
    },
    operationState: 'idle',
    completedTargetIds: [],
    nextAction: selectedTargetIds.length === 0 ? 'complete-no-external-publication' : `publish:${selectedTargetIds[0]}`,
  };
}

function selectTargets(operation, selectedTargetIds, reference = 'owner-selection-next') {
  const next = clone(operation);
  next.plan.selectedTargetIds = [...selectedTargetIds];
  next.selectionAuthority = {
    reference,
    issuerRole: 'owner',
    status: 'current',
    selectedTargetIds: [...selectedTargetIds],
    destinations: Object.fromEntries(selectedTargetIds.map((id) => [id, next.plan.destinations[id]])),
  };
  next.requiredSelectionAuthorityReference = reference;
  next.readiness = Object.fromEntries(Object.keys(next.channels).map((id) => [id, selectedTargetIds.includes(id)]));
  next.nextAction = selectedTargetIds.length === 0 ? 'complete-no-external-publication' : `publish:${selectedTargetIds[0]}`;
  return next;
}

function sameSet(left, right) {
  return left.length === right.length && left.every((value) => right.includes(value));
}

function validateSelectionAuthority(operation) {
  const authority = operation.selectionAuthority;
  if (authority === null) return {ok: false, reason: 'owner-target-selection-authority-required'};
  if (authority.issuerRole !== 'owner') return {ok: false, reason: 'selection-authority-owner-required'};
  if (authority.status !== 'current') return {ok: false, reason: 'selection-authority-stale'};
  if (authority.reference !== operation.requiredSelectionAuthorityReference) {
    return {ok: false, reason: 'selection-authority-reference-mismatch'};
  }
  if (!sameSet(authority.selectedTargetIds, operation.plan.selectedTargetIds)) {
    return {ok: false, reason: 'selection-authority-target-mismatch'};
  }
  for (const targetId of operation.plan.selectedTargetIds) {
    if (authority.destinations[targetId] !== operation.plan.destinations[targetId]) {
      return {ok: false, reason: 'selection-authority-destination-mismatch'};
    }
  }
  return {ok: true};
}

function evaluateReadiness(operation) {
  if (operation.plan.declaredTargetIds.length === 0) {
    return {
      ready: operation.candidateValidation,
      scope: 'no-external-publication',
      selectedTargetIds: [],
      inventedChannels: 0,
    };
  }
  for (const targetId of operation.plan.selectedTargetIds) {
    for (const prerequisite of operation.plan.dependencies[targetId] ?? []) {
      if (!operation.readiness[prerequisite] && !operation.completedTargetIds.includes(prerequisite)) {
        return {ready: false, reason: `selected-target-prerequisite-not-ready:${prerequisite}`};
      }
    }
    if (!operation.readiness[targetId]) return {ready: false, reason: `selected-target-not-ready:${targetId}`};
  }
  return {
    ready: operation.candidateValidation,
    selectedTargetIds: [...operation.plan.selectedTargetIds],
    deferred: Object.values(operation.channels)
      .filter(({id, applicability}) => applicability === 'applicable' && !operation.plan.selectedTargetIds.includes(id))
      .map(({id, lifecycle, obligations}) => ({id, lifecycle, obligations: [...obligations]})),
  };
}

function authorizeAndPublish(operation, {targetId, destination}) {
  const selection = validateSelectionAuthority(operation);
  if (!selection.ok) return selection;
  if (!operation.plan.declaredTargetIds.includes(targetId)) return {ok: false, reason: 'publication-target-not-declared'};
  if (!operation.plan.selectedTargetIds.includes(targetId)) return {ok: false, reason: 'publication-target-not-selected'};
  if (operation.plan.destinations[targetId] !== destination) return {ok: false, reason: 'publication-destination-not-in-plan'};
  if (!operation.readiness[targetId]) return {ok: false, reason: `selected-target-not-ready:${targetId}`};
  const authority = operation.publicationAuthorities[targetId];
  if (!authority) return {ok: false, reason: `publication-authority-missing:${targetId}`};
  if (authority.issuerRole !== 'publication-authority' || authority.status !== 'current'
    || authority.targetId !== targetId || authority.destination !== destination) {
    return {ok: false, reason: 'publication-destination-not-authorized'};
  }
  const next = clone(operation);
  next.channels[targetId].lifecycle = 'published';
  next.completedTargetIds = [...new Set([...next.completedTargetIds, targetId])];
  return {ok: true, operation: next};
}

function transitionDeferredChannel(operation, targetId, state) {
  const target = operation.channels[targetId];
  if (!target || operation.plan.selectedTargetIds.includes(targetId)) return {ok: false, reason: 'target-is-not-deferred'};
  if (state === 'not-applicable') return {ok: false, reason: 'applicability-authority-and-evidence-required'};
  if (state === 'published') return {ok: false, reason: 'publication-authority-and-evidence-required'};
  return {ok: false, reason: 'unsupported-channel-transition'};
}

function publishSimultaneously(operation) {
  const selection = validateSelectionAuthority(operation);
  if (!selection.ok) return selection;
  for (const targetId of operation.plan.selectedTargetIds) {
    if (!operation.readiness[targetId]) return {ok: false, reason: `selected-target-not-ready:${targetId}`};
    const authority = operation.publicationAuthorities[targetId];
    if (!authority) return {ok: false, reason: `publication-authority-missing:${targetId}`};
    if (authority.issuerRole !== 'publication-authority' || authority.status !== 'current' || authority.targetId !== targetId
      || authority.destination !== operation.plan.destinations[targetId]) {
      return {ok: false, reason: `publication-authority-invalid:${targetId}`};
    }
  }
  const next = clone(operation);
  for (const targetId of next.plan.selectedTargetIds) {
    next.channels[targetId].lifecycle = 'published';
    next.completedTargetIds.push(targetId);
  }
  return {ok: true, operation: next};
}

function evidenceDisposition(prior, current, claims) {
  const changed = new Set(Object.keys(current).filter((key) => current[key] !== prior[key]));
  const reopened = [];
  const preserved = [];
  for (const [claimId, claim] of Object.entries(claims)) {
    (claim.selectors.some((selector) => changed.has(selector)) ? reopened : preserved).push(claimId);
  }
  return {changed: [...changed].sort(), reopened: reopened.sort(), preserved: preserved.sort()};
}

function durableRecord(operation) {
  return {
    operationId: operation.operationId,
    operationState: operation.operationState,
    channels: operation.channels,
    plan: operation.plan,
    completedTargetIds: operation.completedTargetIds,
    selectionAuthority: operation.selectionAuthority,
    requiredSelectionAuthorityReference: operation.requiredSelectionAuthorityReference,
    readiness: operation.readiness,
    publicationAuthorities: operation.publicationAuthorities,
    candidateValidation: operation.candidateValidation,
    identities: operation.identities,
    evidenceClaims: operation.evidenceClaims,
    nextAction: operation.nextAction,
  };
}

function recover(serialized) {
  const record = JSON.parse(serialized);
  return {
    completed: record.completedTargetIds.map((id) => ({id, lifecycle: record.channels[id].lifecycle})),
    deferred: Object.values(record.channels)
      .filter(({id, applicability}) => applicability === 'applicable' && !record.plan.selectedTargetIds.includes(id))
      .map(({id, lifecycle, obligations}) => ({id, lifecycle, obligations})),
    nextAction: record.nextAction,
    dispatch: ['dispatched', 'running', 'accepted'].includes(record.operationState)
      ? {ok: false, reason: 'duplicate-dispatch-forbidden'}
      : {ok: true},
  };
}

test('one-channel adopter selects and publishes its only channel', () => {
  const scenario = cases['one-channel-publication'];
  let operation = completeOperation(scenario.channelIds);
  operation = selectTargets(operation, scenario.selectedTargetIds);
  assert.deepEqual(validateSelectionAuthority(operation), {ok: true});
  const result = authorizeAndPublish(operation, scenario.publish);
  assert.equal(result.ok, true);
  assert.equal(result.operation.channels['channel-a'].lifecycle, 'published');
});

test('two-channel adopter publishes A while applicable B remains pending', () => {
  const scenario = cases['selected-subset-preserves-pending'];
  const operation = selectTargets(completeOperation(scenario.channelIds), scenario.selectedTargetIds);
  operation.plan.dependencies = scenario.dependencies;
  const result = authorizeAndPublish(operation, {targetId: 'channel-a', destination: 'destination-a'});
  assert.equal(result.ok, true);
  assert.equal(result.operation.channels['channel-b'].lifecycle, 'pending');
  assert.deepEqual(result.operation.channels['channel-b'].obligations, ['prepare-channel-b', 'validate-channel-b', 'publish-channel-b']);
});

test('missing wrong stale or provider-supplied target-selection authority stops before work', () => {
  const base = completeOperation();
  assert.deepEqual(validateSelectionAuthority(base), {ok: true});
  const mutations = {
    missing(operation) { operation.selectionAuthority = null; },
    'wrong-reference'(operation) { operation.selectionAuthority.reference = 'owner-selection-wrong'; },
    'wrong-targets'(operation) { operation.selectionAuthority.selectedTargetIds = ['channel-b']; },
    stale(operation) { operation.selectionAuthority.status = 'stale'; },
    'provider-supplied'(operation) { operation.selectionAuthority.issuerRole = 'provider-automation'; },
    'wrong-destination'(operation) { operation.selectionAuthority.destinations['channel-a'] = 'destination-x'; },
  };
  const reasons = {
    missing: 'owner-target-selection-authority-required',
    'wrong-reference': 'selection-authority-reference-mismatch',
    'wrong-targets': 'selection-authority-target-mismatch',
    stale: 'selection-authority-stale',
    'provider-supplied': 'selection-authority-owner-required',
    'wrong-destination': 'selection-authority-destination-mismatch',
  };
  const fixtureMutations = [
    cases['missing-owner-selection'].authorityMutation,
    ...cases['target-selection-authority'].mutations.filter((mutation) => mutation !== 'missing'),
  ];
  for (const mutation of fixtureMutations) {
    const operation = clone(base);
    mutations[mutation](operation);
    assert.deepEqual(validateSelectionAuthority(operation), {ok: false, reason: reasons[mutation]});
  }
});

test('publication through A does not establish publication through B', () => {
  const scenario = cases['cross-channel-evidence-isolated'];
  const operation = selectTargets(completeOperation(), scenario.selectedTargetIds);
  const result = authorizeAndPublish(operation, scenario.publish);
  assert.equal(result.operation.channels['channel-a'].lifecycle, 'published');
  assert.equal(result.operation.channels['channel-b'].lifecycle, 'pending');
});

test('independent deferred channel retains lifecycle and obligations without blocking', () => {
  const scenario = cases['independent-unselected-does-not-block'];
  const operation = selectTargets(completeOperation(), scenario.selectedTargetIds);
  operation.plan.dependencies = scenario.dependencies;
  const before = clone(operation.channels['channel-b']);
  const result = evaluateReadiness(operation);
  assert.equal(result.ready, true);
  assert.deepEqual(result.selectedTargetIds, ['channel-a']);
  assert.deepEqual(result.deferred, [{id: 'channel-b', lifecycle: before.lifecycle, obligations: before.obligations}]);
  assert.deepEqual(operation.channels['channel-b'], before);
});

test('unselected declared prerequisite blocks selected operation', () => {
  const operation = completeOperation();
  operation.plan.dependencies = cases['unselected-prerequisite-blocks'].dependencies;
  assert.deepEqual(evaluateReadiness(operation), {ready: false, reason: 'selected-target-prerequisite-not-ready:channel-b'});
});

test('unqualified all-channel readiness is rejected', () => {
  const operation = completeOperation();
  const claim = cases['unqualified-readiness-rejected'].claim;
  const reason = claim.ready && claim.targetIds.length === 0 && Object.keys(operation.channels).length > 1
    ? 'unqualified-readiness'
    : null;
  assert.equal(reason, 'unqualified-readiness');
});

test('later owner-started operation reloads deferred state and reuses only unchanged evidence', () => {
  const scenario = cases['later-deferred-selection'];
  let prior = selectTargets(completeOperation(), scenario.priorSelectedTargetIds, 'owner-selection-prior');
  prior.channels['channel-a'].lifecycle = 'published';
  prior.completedTargetIds = ['channel-a'];
  const reloaded = JSON.parse(JSON.stringify(durableRecord(prior)));
  assert.equal(reloaded.channels['channel-b'].lifecycle, 'pending');
  const later = selectTargets(reloaded, scenario.laterSelectedTargetIds, 'owner-selection-later');
  assert.deepEqual(validateSelectionAuthority(later), {ok: true});
  const currentIdentities = clone(later.identities);
  for (const key of scenario.changedIdentityKeys) currentIdentities[key] = `${currentIdentities[key]}-changed`;
  const disposition = evidenceDisposition(later.identities, currentIdentities, later.evidenceClaims);
  assert.deepEqual(disposition.reopened, ['readiness:channel-a']);
  assert.deepEqual(disposition.preserved, ['candidate-validation', 'readiness:channel-b']);
  assert.deepEqual(
    scenario.unchangedIdentityKeys.filter((key) => later.identities[key] === currentIdentities[key]),
    scenario.unchangedIdentityKeys,
  );
});

test('changed target artifact and metadata reopen only matching target evidence', () => {
  const operation = completeOperation();
  const current = clone(operation.identities);
  for (const key of cases['proportional-invalidation'].changedIdentityKeys) current[key] = `${current[key]}-changed`;
  const disposition = evidenceDisposition(operation.identities, current, operation.evidenceClaims);
  assert.deepEqual(disposition.changed, ['artifact:channel-b', 'metadata:channel-b']);
  assert.deepEqual(disposition.reopened, ['readiness:channel-b']);
  assert.deepEqual(disposition.preserved, ['candidate-validation', 'readiness:channel-a']);
});

test('publication through undeclared target or destination is rejected', () => {
  const operation = completeOperation(['channel-a']);
  assert.deepEqual(authorizeAndPublish(operation, cases['undeclared-publication'].publish), {ok: false, reason: 'publication-target-not-declared'});
  assert.deepEqual(authorizeAndPublish(operation, {targetId: 'channel-a', destination: 'destination-x'}), {ok: false, reason: 'publication-destination-not-in-plan'});
  operation.plan.destinations['channel-a'] = 'destination-x';
  operation.selectionAuthority.destinations['channel-a'] = 'destination-x';
  assert.deepEqual(authorizeAndPublish(operation, {targetId: 'channel-a', destination: 'destination-x'}), {ok: false, reason: 'publication-destination-not-authorized'});
});

test('deferred channel cannot become not-applicable or published without exact authority and evidence', () => {
  const operation = completeOperation();
  const {targetId, attemptedStates} = cases['forbidden-deferred-channel-mutation'];
  assert.deepEqual(transitionDeferredChannel(operation, targetId, attemptedStates[0]), {ok: false, reason: 'applicability-authority-and-evidence-required'});
  assert.deepEqual(transitionDeferredChannel(operation, targetId, attemptedStates[1]), {ok: false, reason: 'publication-authority-and-evidence-required'});
  assert.equal(operation.channels[targetId].lifecycle, 'pending');
});

test('simultaneous publication needs readiness and authority for every selected target', () => {
  const operation = selectTargets(completeOperation(), cases['simultaneous-needs-all'].selectedTargetIds);
  operation.readiness['channel-b'] = false;
  assert.deepEqual(publishSimultaneously(operation), {ok: false, reason: 'selected-target-not-ready:channel-b'});
  assert.equal(operation.channels['channel-a'].lifecycle, 'pending');
  operation.readiness['channel-b'] = true;
  delete operation.publicationAuthorities['channel-b'];
  assert.deepEqual(publishSimultaneously(operation), {ok: false, reason: 'publication-authority-missing:channel-b'});
  assert.equal(operation.channels['channel-a'].lifecycle, 'pending');
  operation.publicationAuthorities['channel-b'] = {
    reference: 'publication-channel-b-2',
    issuerRole: 'publication-authority',
    status: 'current',
    targetId: 'channel-b',
    destination: 'destination-b',
  };
  const result = publishSimultaneously(operation);
  assert.equal(result.ok, true);
  assert.deepEqual(result.operation.completedTargetIds, ['channel-a', 'channel-b']);
});

test('adopter with no external channel derives readiness without inventing one', () => {
  const operation = completeOperation(cases['no-external-channel'].channelIds);
  assert.deepEqual(evaluateReadiness(operation), {ready: true, scope: 'no-external-publication', selectedTargetIds: [], inventedChannels: 0});
});

test('recovery reloads exact durable state without chat and rejects duplicate dispatch', () => {
  const scenario = cases['recovery-preserves-staged-state'];
  const operation = completeOperation();
  operation.channels['channel-a'].lifecycle = 'published';
  operation.completedTargetIds = scenario.completedTargetIds;
  operation.operationState = scenario.operationState;
  operation.nextAction = scenario.nextAction;
  operation.chatHistory = {session: 'must-not-serialize'};
  const serialized = JSON.stringify(durableRecord(operation));
  assert.equal(serialized.includes('chatHistory'), false);
  assert.equal(serialized.includes('session'), false);
  const result = recover(serialized);
  assert.deepEqual(result.completed, [{id: 'channel-a', lifecycle: 'published'}]);
  assert.deepEqual(result.deferred, [{id: 'channel-b', lifecycle: 'pending', obligations: ['prepare-channel-b', 'validate-channel-b', 'publish-channel-b']}]);
  assert.equal(result.nextAction, 'start-future-channel-b-operation');
  assert.deepEqual(result.dispatch, {ok: false, reason: 'duplicate-dispatch-forbidden'});
});

test('structured contract exposes the staged multi-channel authority model', async () => {
  const contract = await json('contract.json');
  assert.equal(contract.distributionChannelModel.minimumDeclaredExternalChannels, 0);
  assert.deepEqual(contract.distributionChannelModel.supportedTopologies, [
    'one-artifact-one-channel',
    'one-artifact-many-channels',
    'target-specific-artifacts-or-metadata',
    'simultaneous-selected-targets',
    'staged-adopter-declared-order',
    'dependent-targets',
    'independent-targets',
  ]);
  assert.equal(contract.distributionChannelModel.ownerMustSelectExactTargetSet, true);
  assert.equal(contract.distributionChannelModel.providerOrAutomationMaySelectOrDeferTargets, false);
  assert.equal(contract.targetScopedReadiness.unqualifiedSuccessRejectedWhenMultipleApplicableOrAmbiguous, true);
  assert.equal(contract.stagedChannelReconciliation.oneTargetEvidenceSatisfiesAnother, false);
  assert.equal(contract.stagedChannelReconciliation.recoveryMayInferPreviouslyUnselectedTarget, false);
  assert.equal(contract.stagedChannelEvidenceReuse.revalidationIsProportionalToAffectedTargets, true);
});
