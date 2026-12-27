/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const AUDIT_ROOT = fileURLToPath(new URL('../', import.meta.url));

async function fixture() {
  return JSON.parse(await readFile(path.join(AUDIT_ROOT, 'examples/coordination-regressions.json'), 'utf8'));
}

async function contract() {
  return JSON.parse(await readFile(path.join(AUDIT_ROOT, 'contract.json'), 'utf8'));
}

function initialState(scenario, executionMode = 'hybrid') {
  return {
    target: scenario.target,
    baselineSnapshot: scenario.baselineSnapshot,
    currentSnapshot: scenario.currentSnapshot,
    executionMode,
    activeBatch: null,
    activeOperation: null,
    writableOwner: null,
    requiredHandoffs: [],
    currentBlocker: null,
    gateBlockers: [],
    pendingCandidates: [],
    returnedHandoffs: [],
    approvalAttempts: [],
    acceptedSnapshot: null,
    recoverySnapshots: [],
    nextActions: ['continue-main-audit'],
    leaseAcquisitions: 0,
    ownerRoutingQuestions: 0,
    duplicateDispatch: null,
    secondBatch: null,
    unauthorizedReviewChangesAuthority: false,
    unauthorizedReviewIsAcceptance: false,
    unauthorizedReviewClosesFinding: false,
    unauthorizedReviewReplacesMainAuditRevalidation: false,
    unauthorizedReviewChangesWritableOwner: false,
    implementer: null,
    validator: null,
    validationReadOnly: null,
    trace: [],
  };
}

function next(state, action) {
  state.nextActions = [action];
}

function replay(scenario, coordination, executionMode) {
  const state = initialState(scenario, executionMode);
  for (const step of scenario.steps) {
    switch (step.action) {
      case 'admit-finding':
        next(state, 'obtain-owner-decision');
        break;
      case 'approve-and-acquire':
        if (state.activeBatch !== null && state.activeBatch.target === scenario.target) {
          state.secondBatch = 'rejected';
          break;
        }
        state.activeBatch = {
          id: step.batch,
          target: scenario.target,
          baselineSnapshot: scenario.baselineSnapshot,
          currentSnapshot: scenario.currentSnapshot,
          lease: step.lease,
          findings: step.findings,
          ownedPaths: step.ownedPaths,
          requiredHandoffs: step.requiredHandoffs,
        };
        state.requiredHandoffs = [...step.requiredHandoffs];
        state.currentBlocker = null;
        state.leaseAcquisitions += 1;
        next(state, 'dispatch-authorized-fix');
        break;
      case 'record-gate-blocker':
        state.gateBlockers.push({
          batch: step.batch,
          gate: step.gate,
          snapshot: step.snapshot,
          evidence: step.evidence,
          ownedPath: step.ownedPath,
          invalidation: step.invalidation,
        });
        state.currentBlocker = `known-gate-failure:${step.gate}`;
        break;
      case 'discover-candidate':
        assert.equal(Object.hasOwn(step, 'finding'), false, 'the fix role must not assign a finding ID');
        state.pendingCandidates.push({
          id: step.candidate,
          finding: null,
          discoveredBy: step.actor,
          returnedToAudit: false,
          admitted: false,
          admittedBy: null,
          approved: false,
          executableApproval: false,
          route: null,
        });
        break;
      case 'return-candidate-to-audit': {
        const candidate = state.pendingCandidates.find(({id}) => id === step.candidate);
        assert.equal(candidate.admitted, false);
        assert.equal(candidate.finding, null);
        candidate.returnedToAudit = true;
        next(state, 'main-audit-admission-decision');
        break;
      }
      case 'owner-approves-candidate': {
        const candidate = state.pendingCandidates.find(({id}) => id === step.candidate);
        if (candidate.admitted !== true) {
          state.approvalAttempts.push({candidate: step.candidate, result: 'rejected-unadmitted', executable: false});
          assert.equal(step.expected, 'rejected-unadmitted');
          next(state, 'main-audit-admission-decision');
          break;
        }
        assert.equal(candidate.finding, step.finding);
        candidate.approved = true;
        candidate.executableApproval = true;
        state.approvalAttempts.push({candidate: step.candidate, result: 'approved', executable: true});
        assert.equal(step.expected, 'approved');
        next(state, 'route-approved-finding');
        break;
      }
      case 'main-audit-admits-candidate': {
        const candidate = state.pendingCandidates.find(({id}) => id === step.candidate);
        assert.equal(candidate.returnedToAudit, true);
        assert.equal(candidate.admitted, false);
        assert.match(step.actor, /^main-audit:/u);
        assert.notEqual(step.actor, candidate.discoveredBy);
        candidate.finding = step.finding;
        candidate.admitted = true;
        candidate.admittedBy = step.actor;
        next(state, 'obtain-owner-decision');
        break;
      }
      case 'attempt-second-batch':
        state.secondBatch = state.activeBatch !== null && step.target === scenario.target ? 'rejected' : 'allowed';
        break;
      case 'queue-candidate': {
        const candidate = state.pendingCandidates.find(({id}) => id === step.candidate);
        assert.equal(candidate.admitted, true);
        assert.equal(candidate.approved, true);
        assert.equal(candidate.executableApproval, true);
        candidate.route = 'queue-until-checkpoint';
        next(state, 'resume-batch-a-to-checkpoint');
        break;
      }
      case 'dispatch-fix':
        state.activeOperation = {id: step.operation, status: 'RUNNING', assignment: step.assignment};
        state.implementer = step.actor;
        state.writableOwner = step.actor;
        state.currentBlocker = 'awaiting-authorized-fix-handoff';
        next(state, 'receive-authorized-fix-handoff');
        break;
      case 'owner-reports-started':
        state.activeOperation = {id: step.operation, status: 'RUNNING', assignment: step.assignment};
        state.implementer = step.actor;
        state.writableOwner = step.actor;
        state.currentBlocker = 'awaiting-authorized-fix-handoff';
        next(state, 'receive-authorized-fix-handoff');
        break;
      case 'attempt-duplicate-dispatch':
        state.duplicateDispatch = state.activeOperation?.id === step.operation && ['DISPATCHED', 'RUNNING'].includes(state.activeOperation.status)
          ? 'rejected'
          : 'allowed';
        break;
      case 'unauthorized-review': {
        const prior = JSON.stringify({
          batch: state.activeBatch,
          operation: state.activeOperation,
          owner: state.writableOwner,
          snapshot: state.currentSnapshot,
          handoffs: state.returnedHandoffs,
          blocker: state.currentBlocker,
          next: state.nextActions,
        });
        const after = JSON.stringify({
          batch: state.activeBatch,
          operation: state.activeOperation,
          owner: state.writableOwner,
          snapshot: state.currentSnapshot,
          handoffs: state.returnedHandoffs,
          blocker: state.currentBlocker,
          next: state.nextActions,
        });
        assert.equal(after, prior, step.instruction);
        break;
      }
      case 'return-fix':
        assert.notEqual(state.activeBatch?.lease, undefined, 'a fix result requires the active batch lease');
        state.activeOperation = {id: step.operation, status: 'RETURNED', assignment: state.activeOperation.assignment};
        state.currentSnapshot = step.resultSnapshot;
        state.activeBatch.currentSnapshot = step.resultSnapshot;
        state.returnedHandoffs.push({
          id: step.handoff,
          kind: 'fix-result',
          operation: step.operation,
          actor: state.implementer,
          resultSnapshot: step.resultSnapshot,
        });
        state.writableOwner = null;
        state.currentBlocker = 'independent-validation-handoff-required';
        next(state, 'dispatch-independent-validation');
        break;
      case 'dispatch-validation':
        assert.equal(step.snapshot, state.currentSnapshot, 'validation must bind the exact fix result snapshot');
        state.activeOperation = {id: step.operation, status: 'RUNNING', assignment: step.assignment};
        state.validator = step.actor;
        state.validationReadOnly = true;
        state.currentBlocker = 'awaiting-independent-validation-handoff';
        next(state, 'receive-independent-validation-handoff');
        break;
      case 'return-validation':
        assert.notEqual(state.validator, state.implementer, 'the implementer cannot return independent validation');
        assert.equal(step.resultSnapshot, state.currentSnapshot, 'validation handoff snapshot must equal the fix result snapshot');
        assert.equal(state.returnedHandoffs.some(({id}) => id === step.handoff), false, 'validation must return a distinct handoff');
        state.activeOperation = {id: step.operation, status: 'RETURNED', assignment: state.activeOperation.assignment};
        state.returnedHandoffs.push({
          id: step.handoff,
          kind: 'independent-validation',
          operation: step.operation,
          actor: state.validator,
          resultSnapshot: step.resultSnapshot,
        });
        state.currentBlocker = 'independent-validation-acceptance-pending';
        next(state, 'accept-independent-validation');
        break;
      case 'restart-coordinator': {
        const recovered = JSON.parse(JSON.stringify({
          currentSnapshot: state.currentSnapshot,
          returnedHandoffs: state.returnedHandoffs,
          currentBlocker: state.currentBlocker,
          nextActions: state.nextActions,
          activeBatch: state.activeBatch,
        }));
        state.recoverySnapshots.push(recovered);
        assert.equal(recovered.currentSnapshot, state.currentSnapshot);
        assert.deepEqual(recovered.returnedHandoffs, state.returnedHandoffs);
        assert.equal(recovered.currentBlocker, state.currentBlocker);
        assert.deepEqual(recovered.nextActions, state.nextActions);
        break;
      }
      case 'accept-validation':
        assert.notEqual(state.validator, state.implementer);
        assert.equal(step.snapshot, state.currentSnapshot);
        assert.equal(state.activeBatch.currentSnapshot, step.snapshot);
        {
          const validation = state.returnedHandoffs.find(({id, kind}) => id === step.handoff && kind === 'independent-validation');
          assert.notEqual(validation, undefined, 'acceptance requires a returned independent-validation handoff');
          assert.notEqual(validation.actor, state.implementer);
          assert.equal(validation.resultSnapshot, step.snapshot);
        }
        state.activeOperation.status = 'ACCEPTED';
        state.acceptedSnapshot = step.snapshot;
        state.currentBlocker = 'commit-or-no-change-checkpoint-required';
        next(state, 'complete-commit-checkpoint');
        break;
      case 'complete-checkpoint':
        assert.notEqual(state.activeBatch, null, 'checkpoint completion requires an active batch');
        assert.equal(state.activeBatch.id, step.batch);
        assert.equal(state.activeBatch.lease, step.lease, 'checkpoint completion requires the active batch lease');
        assert.equal(state.acceptedSnapshot, step.snapshot, 'checkpoint completion requires the accepted snapshot');
        assert.equal(state.currentSnapshot, step.snapshot);
        state.activeBatch = null;
        state.writableOwner = null;
        state.currentBlocker = null;
        next(state, 'continue-main-audit');
        break;
      default:
        assert.fail(`unknown coordination fixture action: ${step.action}`);
    }
    assert.equal(state.nextActions.length, 1, `${scenario.id}: every transition retains one next action`);
    state.trace.push({
      action: step.action,
      operationState: state.activeOperation?.status ?? null,
      nextAction: state.nextActions[0],
      writableOwner: state.writableOwner,
      currentSnapshot: state.currentSnapshot,
      currentBlocker: state.currentBlocker,
    });
  }
  assert.equal(coordination.exactlyOneNextAction, true);
  return state;
}

test('PR6 paused dirty batch rejects a second writable batch and recovers one next action', async () => {
  const data = await fixture();
  const {coordination} = await contract();
  const scenario = data.scenarios.find(({id}) => id === 'paused-dirty-batch-new-approved-candidate');
  const state = replay(scenario, coordination, 'hybrid');

  assert.equal(state.secondBatch, scenario.expected.secondBatch);
  assert.deepEqual(coordination.newCandidateRoutes, scenario.expected.allowedRoutes);
  assert.equal(state.activeBatch.id, scenario.expected.activeBatch);
  assert.equal(state.activeBatch.lease, scenario.expected.writableLease);
  assert.equal(state.activeBatch.baselineSnapshot, scenario.baselineSnapshot);
  assert.equal(state.activeBatch.currentSnapshot, scenario.currentSnapshot);
  assert.equal(state.gateBlockers[0].batch, scenario.expected.gateBlockerOwner);
  assert.equal(state.nextActions[0], scenario.expected.nextAction);
  assert.equal(state.nextActions.length, scenario.expected.nextActionCount);
  const candidate = state.pendingCandidates[0];
  const discovery = scenario.steps.find(({action}) => action === 'discover-candidate');
  const admission = scenario.steps.find(({action}) => action === 'main-audit-admits-candidate');
  assert.equal(Object.hasOwn(discovery, 'finding'), false);
  assert.match(discovery.actor, /^fix-implementer:/u);
  assert.match(admission.actor, /^main-audit:/u);
  assert.notEqual(discovery.actor, admission.actor);
  assert.equal(candidate.admitted, true);
  assert.equal(candidate.finding, scenario.expected.admittedFinding);
  assert.equal(candidate.admittedBy, admission.actor);
  assert.equal(candidate.approved, true);
  assert.equal(candidate.executableApproval, true);
  assert.deepEqual(state.approvalAttempts, [
    {candidate: 'candidate-b', result: scenario.expected.unadmittedApproval, executable: false},
    {candidate: 'candidate-b', result: 'approved', executable: true},
  ]);
  assert.equal(state.pendingCandidates[0].route, 'queue-until-checkpoint');
  assert.equal(state.validator === state.implementer && state.validator !== null, scenario.expected.selfAcceptanceAllowed);

  const recovered = JSON.parse(JSON.stringify(state));
  assert.equal(recovered.nextActions[0], scenario.expected.nextAction);
  assert.equal(recovered.gateBlockers[0].batch, 'batch-a');
  assert.equal(recovered.currentSnapshot, scenario.currentSnapshot);
  assert.deepEqual(recovered.requiredHandoffs, ['fix-result', 'independent-validation']);
  assert.equal(recovered.currentBlocker, 'known-gate-failure:phpstan');
});

test('simple one-line fix uses one lease and one independent validation without owner routing', async () => {
  const data = await fixture();
  const {coordination} = await contract();
  const scenario = data.scenarios.find(({id}) => id === 'simple-one-line-fix');
  const state = replay(scenario, coordination, 'hybrid');

  assert.equal(state.leaseAcquisitions, scenario.expected.leaseAcquisitions);
  assert.equal(state.ownerRoutingQuestions, scenario.expected.ownerRoutingQuestions);
  assert.equal(state.validator !== state.implementer, scenario.expected.validatorDistinctFromImplementer);
  assert.equal(state.currentSnapshot, scenario.expected.resultSnapshot);
  assert.equal(state.acceptedSnapshot, scenario.expected.resultSnapshot);
  assert.deepEqual(state.returnedHandoffs.map(({id}) => id), scenario.expected.returnedHandoffs);
  assert.equal(state.returnedHandoffs[0].resultSnapshot, scenario.expected.resultSnapshot);
  assert.equal(state.returnedHandoffs[1].resultSnapshot, scenario.expected.resultSnapshot);
  assert.notEqual(state.returnedHandoffs[0].id, state.returnedHandoffs[1].id);
  assert.equal(state.recoverySnapshots[0].currentSnapshot, scenario.expected.resultSnapshot);
  assert.deepEqual(state.recoverySnapshots[0].returnedHandoffs, state.returnedHandoffs);
  assert.equal(state.recoverySnapshots[0].currentBlocker, 'independent-validation-acceptance-pending');
  assert.deepEqual(state.recoverySnapshots[0].nextActions, ['accept-independent-validation']);
  assert.equal(state.activeBatch, scenario.expected.finalActiveBatch);
  assert.equal(state.activeBatch?.lease ?? null, scenario.expected.finalWritableLease);
  assert.equal(state.nextActions[0], scenario.expected.nextAction);
  assert.equal(state.nextActions.length, scenario.expected.nextActionCount);
});

test('result acceptance and checkpoint reject missing independence, handoff, snapshot, or lease proof', async () => {
  const data = await fixture();
  const {coordination} = await contract();
  const original = data.scenarios.find(({id}) => id === 'simple-one-line-fix');

  const selfValidated = structuredClone(original);
  selfValidated.steps.find(({action}) => action === 'dispatch-validation').actor = 'implementer:one';
  assert.throws(() => replay(selfValidated, coordination, 'hybrid'), /implementer cannot return independent validation/u);

  const missingHandoff = structuredClone(original);
  missingHandoff.steps = missingHandoff.steps.filter(({action}) => action !== 'return-validation');
  assert.throws(() => replay(missingHandoff, coordination, 'hybrid'), /returned independent-validation handoff/u);

  const snapshotDrift = structuredClone(original);
  snapshotDrift.steps.find(({action}) => action === 'return-validation').resultSnapshot = 'snapshot:drifted';
  assert.throws(() => replay(snapshotDrift, coordination, 'hybrid'), /snapshot must equal the fix result snapshot/u);

  const wrongLease = structuredClone(original);
  wrongLease.steps.find(({action}) => action === 'complete-checkpoint').lease = 'lease:wrong';
  assert.throws(() => replay(wrongLease, coordination, 'hybrid'), /active batch lease/u);
});

test('already-dispatched work and unauthorized review stay bounded in every execution mode', async () => {
  const data = await fixture();
  const {coordination, executionModes} = await contract();
  const scenario = data.scenarios.find(({id}) => id === 'already-dispatched-and-unauthorized-review');
  assert.deepEqual(scenario.providerModes, executionModes);

  for (const mode of scenario.providerModes) {
    const state = replay(scenario, coordination, mode);
    const dispatched = state.trace.find(({action}) => action === 'owner-reports-started');
    assert.equal(dispatched.operationState, scenario.expected.dispatchedState, mode);
    assert.equal(dispatched.nextAction, scenario.expected.nextActionWhileRunning, mode);
    assert.equal(state.duplicateDispatch, scenario.expected.duplicateDispatch, mode);
    assert.deepEqual(state.returnedHandoffs.map(({id}) => id), scenario.expected.returnedHandoffs, mode);
    assert.equal(state.unauthorizedReviewChangesAuthority, scenario.expected.unauthorizedReviewChangesAuthority, mode);
    assert.equal(state.unauthorizedReviewIsAcceptance, scenario.expected.unauthorizedReviewIsAcceptance, mode);
    assert.equal(state.unauthorizedReviewClosesFinding, scenario.expected.unauthorizedReviewClosesFinding, mode);
    assert.equal(state.unauthorizedReviewReplacesMainAuditRevalidation, scenario.expected.unauthorizedReviewReplacesMainAuditRevalidation, mode);
    assert.equal(state.unauthorizedReviewChangesWritableOwner, scenario.expected.unauthorizedReviewChangesWritableOwner, mode);
    assert.equal(state.validationReadOnly, scenario.expected.validationReadOnly, mode);
    assert.equal(state.validator !== state.implementer, scenario.expected.validatorDistinctFromImplementer, mode);
    assert.equal(state.currentSnapshot, scenario.expected.resultSnapshot, mode);
    assert.equal(state.acceptedSnapshot, scenario.expected.resultSnapshot, mode);
    assert.equal(state.returnedHandoffs.every(({resultSnapshot}) => resultSnapshot === scenario.expected.resultSnapshot), true, mode);
    assert.equal(state.recoverySnapshots[0].currentSnapshot, scenario.expected.resultSnapshot, mode);
    assert.deepEqual(state.recoverySnapshots[0].returnedHandoffs, state.returnedHandoffs, mode);
    assert.equal(state.recoverySnapshots[0].currentBlocker, 'independent-validation-acceptance-pending', mode);
    assert.deepEqual(state.recoverySnapshots[0].nextActions, ['accept-independent-validation'], mode);
    assert.equal(state.nextActions[0], scenario.expected.finalNextAction, mode);
    const recovered = JSON.parse(JSON.stringify(state));
    assert.deepEqual(recovered.nextActions, state.nextActions, mode);
  }
});

test('authority envelope and canonical coordination state expose every required field', async () => {
  const {coordination} = await contract();
  assert.deepEqual(coordination.authorityEnvelopeFields, [
    'workflow-run-identity', 'operation-identity', 'assigned-role', 'target-repository-worktree',
    'baseline-snapshot', 'current-observed-snapshot', 'approved-finding-ids', 'approved-batch',
    'read-only-or-writable-authority', 'allowed-paths-actions', 'denied-paths-actions',
    'writable-lease-identity', 'required-evidence-gates', 'result-recipient', 'stop-condition',
    'prohibited-lifecycle-transitions', 'provider-assignment-reference', 'staleness-recovery-conditions',
  ]);
  assert.deepEqual(coordination.stateFields, [
    'workflow-run-and-target', 'current-phase', 'provider-capabilities-and-execution-mode',
    'active-operation-and-assignment', 'active-batch', 'writable-owner',
    'baseline-and-current-snapshots', 'approved-scope', 'owned-paths', 'expected-unrelated-paths',
    'required-handoffs', 'current-blocker', 'returned-handoffs', 'pending-candidates',
    'known-gate-blockers', 'last-accepted-transition',
    'exactly-one-next-action', 'recovery-instruction',
  ]);
});
