/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const AUDIT_ROOT = fileURLToPath(new URL('../', import.meta.url));

async function readJson(relativePath) {
  return JSON.parse(await readFile(path.join(AUDIT_ROOT, relativePath), 'utf8'));
}

function headings(markdown) {
  return new Set(markdown.split('\n').flatMap((line) => {
    const match = /^##\s+(.+)$/u.exec(line);
    return match === null ? [] : [match[1]];
  }));
}

test('audit contract exposes stable modes, operations, roles, dispositions, and kernel boundary', async () => {
  const contract = await readJson('contract.json');
  assert.deepEqual(Object.keys(contract), [
    'format',
    'version',
    'requestTypes',
    'modes',
    'executionModes',
    'operationStates',
    'roles',
    'operations',
    'coordination',
    'compatibilityOwnership',
    'records',
    'findingAdmissionOutcomes',
    'admittedFindingDispositions',
    'kernelMapping',
    'outerWorkflowSemantics',
  ]);
  assert.equal(contract.format, 'proof-carrying-workflows.audit-contract');
  assert.equal(contract.version, '1');
  assert.deepEqual(contract.requestTypes, ['complete', 'targeted', 'change-triggered']);
  assert.deepEqual(contract.modes, ['quick', 'standard', 'full']);
  assert.deepEqual(contract.executionModes, ['managed-workers', 'manual-sessions', 'hybrid']);
  assert.deepEqual(contract.operationStates, ['PLANNED', 'DISPATCHED', 'RUNNING', 'RETURNED', 'ACCEPTED', 'REJECTED', 'INTERRUPTED', 'STALE']);
  assert.deepEqual(contract.roles, [
    'owner', 'coordinator', 'main-audit', 'fix-implementer',
    'documentation-localization-writer', 'independent-validator',
    'commit-actor', 'closure-release-authority',
  ]);
  assert.deepEqual(contract.operations.map(({id}) => id), [
    'coordinate', 'start', 'continue', 'owner-review', 'fix', 'revalidate', 'commit-checkpoint', 'close',
  ]);
  assert.equal(contract.coordination.recordLocation, 'canonical-lifecycle-section');
  assert.equal(contract.coordination.recordHeading, 'Audit coordination');
  assert.equal(contract.coordination.singleVisibleLead, true);
  assert.equal(contract.coordination.exactlyOneNextAction, true);
  assert.equal(contract.coordination.recoveryPhrase, 'Continue PCW.');
  assert.equal(contract.coordination.writableLease.maximumUncommittedBatchesPerTargetWorktree, 1);
  assert.equal(contract.coordination.writableLease.requiresExactOwnerApproval, true);
  assert.equal(contract.coordination.writableLease.requiredForWritableOperation, true);
  assert.equal(contract.coordination.writableLease.backgroundExecutionImpliesWriteAuthority, false);
  assert.equal(contract.coordination.writableLease.sharedDirtyWorktreeConcurrencyAllowed, false);
  assert.deepEqual(contract.coordination.stateFields, [
    'workflow-run-and-target', 'current-phase', 'provider-capabilities-and-execution-mode',
    'active-operation-and-assignment', 'active-batch', 'writable-owner',
    'baseline-and-current-snapshots', 'approved-scope', 'owned-paths', 'expected-unrelated-paths',
    'required-handoffs', 'current-blocker', 'returned-handoffs', 'pending-candidates',
    'known-gate-blockers', 'last-accepted-transition', 'exactly-one-next-action', 'recovery-instruction',
  ]);
  assert.deepEqual(contract.coordination.newCandidateRoutes, [
    'amend-active-batch-after-renewed-approval',
    'queue-until-checkpoint',
    'isolated-worktree-with-authorized-integration',
  ]);
  assert.deepEqual(contract.compatibilityOwnership.auditOwns, [
    'declared-constraint-and-public-claim-inspection',
    'contradiction-detection-and-finding-admission',
    'compatibility-sensitive-path-and-seam-identification',
    'per-row-invalidation-decisions',
    'evidence-reuse-decisions',
    'exact-release-workflow-handoff',
  ]);
  assert.equal(contract.compatibilityOwnership.preMergeAuditMayCloseWithReleaseMatrixHandoff, true);
  assert.equal(contract.compatibilityOwnership.auditNormalizesReleaseRecord, false);
  assert.equal(contract.compatibilityOwnership.requiresUnrestrictedPackageRescan, false);
  assert.equal(contract.compatibilityOwnership.auditFinalSeparateFromReleaseReady, true);
  assert.deepEqual(contract.findingAdmissionOutcomes, ['pass', 'fail', 'unresolved', 'maintenance-observation']);
  assert.deepEqual(contract.admittedFindingDispositions, [
    'todo', 'approved-for-fix', 'fix-reported', 'done', 'deferred', 'accepted',
  ]);
  assert.deepEqual(contract.kernelMapping, {
    transition: 'owner-approved-bounded-fix-result',
    acceptMeans: 'eligible-for-main-audit-revalidation',
    authorityBaselineMustMatch: true,
    establishesFindingDone: false,
    establishesAreaClosure: false,
    establishesAuditClosure: false,
    establishesReleaseApproval: false,
    authenticatesOwnerOrActor: false,
  });
  assert.deepEqual(contract.outerWorkflowSemantics, [
    'request-type',
    'quick-standard-full-mode',
    'provider-capability-and-execution-mode',
    'coordination-and-dispatch',
    'writable-batch-lease',
    'compatibility-invalidation-reuse-and-release-handoff',
    'finding-admission',
    'severity',
    'owner-decision',
    'independent-validation',
    'area-and-seam-closure',
  ]);
});

test('audit operation routes and lifecycle templates resolve to package-owned files', async () => {
  const contract = await readJson('contract.json');
  for (const operation of contract.operations) {
    assert.equal((await stat(path.join(AUDIT_ROOT, operation.prompt))).isFile(), true, operation.id);
    assert.ok(contract.roles.includes(operation.role), operation.id);
  }

  assert.deepEqual(contract.records.map(({lifecycle}) => lifecycle), ['pre-release', 'post-release']);
  for (const record of contract.records) {
    const templatePath = path.join(AUDIT_ROOT, record.template);
    assert.equal((await stat(templatePath)).isFile(), true, record.lifecycle);
    const actualHeadings = headings(await readFile(templatePath, 'utf8'));
    const template = await readFile(templatePath, 'utf8');
    for (const required of record.requiredHeadings) {
      assert.equal(actualHeadings.has(required), true, `${record.lifecycle} template missing heading: ${required}`);
    }
    assert.match(template, /- \*\*Required handoffs:\*\*/u, `${record.lifecycle} template missing required handoffs`);
    assert.match(template, /- \*\*Current blocker:\*\*/u, `${record.lifecycle} template missing current blocker`);
    assert.match(template, /- \*\*Returned handoffs:\*\*/u, `${record.lifecycle} template missing returned handoffs`);
    assert.match(template, /- \*\*Known gate blockers:\*\*/u, `${record.lifecycle} template missing known gate blockers`);
  }
});
