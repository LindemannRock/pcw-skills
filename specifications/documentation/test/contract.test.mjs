/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const documentationRoot = fileURLToPath(new URL('../', import.meta.url));

async function readJson(relativePath) {
  return JSON.parse(await readFile(path.join(documentationRoot, relativePath), 'utf8'));
}

function headings(markdown) {
  return new Set(markdown.split('\n').flatMap((line) => {
    const match = /^##\s+(.+)$/u.exec(line);
    return match === null ? [] : [match[1]];
  }));
}

test('documentation contract exposes stable modes, operations, roles, axes, and status vocabulary', async () => {
  const contract = await readJson('contract.json');
  assert.deepEqual(Object.keys(contract), [
    'format',
    'version',
    'modes',
    'roles',
    'operations',
    'records',
    'completionAxes',
    'axisStates',
    'illustrationStates',
    'lifecycleStatus',
  ]);
  assert.equal(contract.format, 'proof-carrying-workflows.documentation-contract');
  assert.equal(contract.version, '1');
  assert.deepEqual(contract.modes, ['review-only', 'authorized-update', 'create', 'change-triggered']);
  assert.deepEqual(contract.roles, ['authority-issuer', 'discovery-session', 'documentation-writer', 'main-validator']);
  assert.deepEqual(contract.operations.map(({id}) => id), [
    'review', 'prepare-update', 'prepare-create', 'prepare-change-triggered', 'write', 'revalidate',
  ]);
  assert.equal(contract.operations.filter(({writesDocumentation}) => writesDocumentation).length, 1);
  assert.deepEqual(contract.completionAxes, [
    'accuracy', 'coverage', 'audience-usefulness', 'integrity', 'examples-and-commands', 'metadata-and-version-coherence',
  ]);
  assert.deepEqual(contract.axisStates, ['current', 'failed', 'stale', 'unchecked', 'not-applicable', 'blocked']);
  assert.deepEqual(contract.illustrationStates, ['not-required', 'ready', 'planned', 'missing', 'stale', 'blocked']);
  assert.deepEqual(contract.lifecycleStatus, {
    field: 'documentation-current',
    current: true,
    notCurrent: false,
    partialRequiresUncheckedScope: true,
    currentnessAuthorityRole: 'main-validator',
  });
});

test('documentation operations and record templates resolve to real contract files', async () => {
  const contract = await readJson('contract.json');
  for (const operation of contract.operations) {
    assert.equal((await stat(path.join(documentationRoot, operation.prompt))).isFile(), true, operation.id);
    assert.ok(contract.roles.includes(operation.role), operation.id);
  }

  assert.deepEqual(contract.records.map(({id}) => id), [
    'lifecycle', 'writer-authority-and-return', 'independent-revalidation',
  ]);
  for (const record of contract.records) {
    const templatePath = path.join(documentationRoot, record.template);
    assert.equal((await stat(templatePath)).isFile(), true, record.id);
    const actualHeadings = headings(await readFile(templatePath, 'utf8'));
    for (const required of record.requiredHeadings) {
      assert.equal(actualHeadings.has(required), true, `${record.id} template missing heading: ${required}`);
    }
  }
});

test('writer authority, writer execution, and revalidation are separate structured operations', async () => {
  const contract = await readJson('contract.json');
  const byId = new Map(contract.operations.map((operation) => [operation.id, operation]));
  assert.equal(byId.get('prepare-update').role, 'authority-issuer');
  assert.equal(byId.get('prepare-create').role, 'authority-issuer');
  assert.equal(byId.get('prepare-change-triggered').role, 'authority-issuer');
  assert.equal(byId.get('write').role, 'documentation-writer');
  assert.equal(byId.get('write').writesDocumentation, true);
  assert.equal(byId.get('revalidate').role, contract.lifecycleStatus.currentnessAuthorityRole);
  assert.equal(byId.get('revalidate').writesDocumentation, false);
  assert.notEqual(byId.get('write').prompt, byId.get('revalidate').prompt);
});
