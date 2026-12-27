/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('audit owns proportional compatibility invalidation and exact release handoff, not readiness', async () => {
  const contract = JSON.parse(await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'));
  const ownership = contract.compatibilityOwnership;

  assert.ok(ownership.auditOwns.includes('per-row-invalidation-decisions'));
  assert.ok(ownership.auditOwns.includes('evidence-reuse-decisions'));
  assert.ok(ownership.auditOwns.includes('exact-release-workflow-handoff'));
  assert.ok(ownership.releaseOwns.includes('final-exact-candidate-runtime-matrix'));
  assert.ok(ownership.releaseOwns.includes('final-release-readiness'));
  assert.deepEqual(ownership.reuseRequiresUnchanged, [
    'runtime-source',
    'dependency-requirements-and-resolution',
    'runtime-and-host-platform-constraints',
    'required-extensions',
    'compatibility-tooling',
  ]);
  assert.equal(ownership.preMergeAuditMayCloseWithReleaseMatrixHandoff, true);
  assert.equal(ownership.auditNormalizesReleaseRecord, false);
  assert.equal(ownership.requiresUnrestrictedPackageRescan, false);
  assert.equal(ownership.auditFinalSeparateFromReleaseReady, true);
});
