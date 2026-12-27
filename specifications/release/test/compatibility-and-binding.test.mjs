/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function json(relativePath) {
  return JSON.parse(await readFile(join(PACKAGE_ROOT, relativePath), 'utf8'));
}

test('runtime, host-floor, quality, and meaningful-smoke evidence remain distinct', async () => {
  const contract = await json('contract.json');
  const fixture = await json('examples/compatibility-and-binding-regressions.json');
  const scenario = fixture.scenarios.find(({id}) => id === 'standard-runtime-release');

  assert.deepEqual(contract.compatibilityEvidence.layers, [
    'declared-constraints-and-public-claims',
    'canonical-quality-runtime',
    'exact-candidate-runtime-matrix',
    'separate-supported-host-platform-floor',
    'database-or-backend-portability-when-applicable',
    'manual-or-live-evidence-when-applicable',
  ]);
  assert.deepEqual(scenario.requiredRuntimeRows, ['floor', 'canonical', 'higher-1', 'higher-2']);
  assert.equal(scenario.canonicalQualityRequired, true);
  assert.equal(scenario.separateHostFloorRequired, true);
  assert.equal(scenario.meaningfulSmokeRequired, true);
  assert.equal(contract.compatibilityEvidence.databaseCartesianProductRequiredByDefault, false);
  assert.equal(contract.compatibilityEvidence.higherRuntimeSupportMayChangeStaticAnalysis, false);
});

test('reuse is explicit and compatibility-sensitive invalidation is proportional', async () => {
  const contract = await json('contract.json');
  const fixture = await json('examples/compatibility-and-binding-regressions.json');
  const documentation = fixture.scenarios.find(({id}) => id === 'documentation-only-release');
  const sensitive = fixture.scenarios.find(({id}) => id === 'compatibility-sensitive-change');

  assert.equal(documentation.reuseAllowed, true);
  assert.deepEqual(documentation.reuseProof, contract.evidenceReuse.unchangedProofFields);
  assert.deepEqual(sensitive.auditInvalidates, ['floor', 'higher-2']);
  assert.deepEqual(sensitive.auditPreserves, ['canonical', 'higher-1']);
  assert.equal(sensitive.releaseExecutesFinalExactMatrix, true);
  assert.equal(contract.evidenceReuse.expensiveRowsRerunForCeremony, false);
});

test('runner currentness never overwrites package-specific smoke', async () => {
  const contract = await json('contract.json');
  const fixture = await json('examples/compatibility-and-binding-regressions.json');
  const stale = fixture.scenarios.find(({id}) => id === 'stale-package-runner');
  const smoke = fixture.scenarios.find(({id}) => id === 'package-specific-smoke');

  assert.notEqual(stale.canonicalDigest, stale.packageDigest);
  assert.equal(stale.differenceDetected, true);
  assert.equal(stale.synchronizationRequiresWritableAuthority, true);
  assert.equal(stale.packageSmokePreserved, true);
  assert.equal(smoke.missingBlocksInstallMode, true);
  assert.equal(smoke.differingValidSmokeOverwritten, false);
  assert.equal(contract.canonicalRunnerCurrentness.differingValidPackageSmokeOverwritten, false);
  assert.equal(contract.canonicalRunnerCurrentness.installModeRequiresMeaningfulPackageSmoke, true);
});

test('ignored lifecycle records block readiness independently from Git state', async () => {
  const contract = await json('contract.json');
  const fixture = await json('examples/compatibility-and-binding-regressions.json');
  const scenario = fixture.scenarios.find(({id}) => id === 'ignored-lifecycle-records');

  assert.equal(scenario.gitClean, true);
  assert.equal(scenario.releaseChecklistCurrent, false);
  assert.equal(scenario.releaseReady, false);
  assert.equal(scenario.reconcileBeforeCommit, contract.lifecycleRecordAuthority.reconcileBeforeCommitCheckpoint);
  assert.equal(scenario.automaticBindingAfterCommit, contract.lifecycleRecordAuthority.bindApplicableRecordsAfterCommit);
  assert.equal(contract.lifecycleRecordAuthority.gitCleanlinessProvesRecordCurrentness, false);
});

test('no-change release and restart recovery invent no work or duplicate dispatch', async () => {
  const contract = await json('contract.json');
  const fixture = await json('examples/compatibility-and-binding-regressions.json');
  const noChange = fixture.scenarios.find(({id}) => id === 'no-change-release');
  const recovery = fixture.scenarios.find(({id}) => id === 'provider-session-recovery');

  assert.deepEqual(noChange, {
    id: 'no-change-release',
    trackedCandidateChanged: false,
    bindCurrentHead: true,
    commitRequired: false,
    auditTriggered: false,
    documentationTriggered: false,
    localizationTriggered: false,
    matrixRerunRequired: false,
  });
  assert.equal(contract.candidateCommitBinding.noChangeBindsCurrentHeadWithoutCommit, true);
  assert.equal(contract.candidateCommitBinding.noChangeInventsTriggeredWorkflowOrEvidenceRerun, false);
  assert.ok(contract.coordination.duplicateDispatchForbiddenWhile.includes(recovery.operationState));
  assert.equal(recovery.duplicateDispatchAllowed, false);
  assert.equal(recovery.askOwnerForSession, false);
  assert.equal(contract.coordination.exactlyOneNextAction, true);
});

test('candidate-to-commit binding requires exact identity and proportional mismatch handling', async () => {
  const contract = await json('contract.json');
  assert.deepEqual(contract.candidateCommitBinding.postCommitEquivalence, [
    'expected-parent', 'exact-path-set', 'tree', 'mode', 'bytes', 'canonical-delta-digest',
  ]);
  assert.equal(contract.candidateCommitBinding.mismatchRequiresProportionalRevalidation, true);
  assert.equal(contract.candidateCommitBinding.coordinatorRoutesAuthorizedBindingAutomatically, true);
  assert.equal(contract.candidateCommitBinding.bindingAuthorityRole, 'main-release-validator');
  assert.equal(contract.candidateCommitBinding.coordinatorMayManufactureOrAcceptBindingProof, false);
  assert.equal(contract.candidateCommitBinding.ownerManagedSessionOrPromptRequired, false);
  assert.equal(contract.candidateCommitBinding.ownerSuppliesCommitIdentifier, false);
  assert.equal(contract.candidateCommitBinding.adapterOwnsConcreteRepositoryAlgorithm, true);
});

test('coordinator remains routing-only while the validator owns post-commit proof', async () => {
  const contract = await json('contract.json');
  assert.equal(contract.coordination.leadRole, 'coordinator');
  assert.equal(contract.lifecycleStatus.readinessAuthorityRole, 'main-release-validator');
  assert.equal(contract.coordination.cannot.includes('validate-readiness'), true);
  assert.equal(contract.coordination.cannot.includes('accept-validation-result-independently'), true);
  assert.equal(contract.coordination.cannot.includes('manufacture-proof'), true);
  assert.equal(contract.coordination.postCommitRouting.operation, 'verify-and-bind-post-commit');
  assert.equal(contract.coordination.postCommitRouting.assignedRole, 'main-release-validator');
  assert.equal(contract.coordination.postCommitRouting.ownerManagedSessionOrPromptRequired, false);
  assert.equal(contract.coordination.exactlyOneNextAction, true);
  assert.deepEqual(contract.coordination.duplicateDispatchForbiddenWhile, ['DISPATCHED', 'RUNNING']);
});
