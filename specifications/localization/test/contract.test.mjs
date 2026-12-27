/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';
import {dirname, join, resolve} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function readJson(relativePath) {
  return JSON.parse(await readFile(join(PACKAGE_ROOT, relativePath), 'utf8'));
}

function headings(markdown) {
  return new Set(markdown.split('\n').flatMap((line) => {
    const match = /^#{1,6}\s+(.+)$/u.exec(line);
    return match === null ? [] : [match[1]];
  }));
}

test('localization contract has one exact structured shape', async () => {
  const contract = await readJson('contract.json');
  assert.deepEqual(Object.keys(contract), [
    'format', 'version', 'modes', 'roles', 'operations', 'records',
    'portability', 'transitionModel', 'semanticReview', 'kernelDecision',
    'statusVocabulary', 'evidenceKinds',
  ]);
  assert.equal(contract.format, 'proof-carrying-workflows.localization-contract');
  assert.equal(contract.version, '1');
  assert.deepEqual(contract.modes, [
    'bootstrap', 'review-repair', 'authorized-update', 'change-triggered', 'read-only-audit',
  ]);
  assert.deepEqual(contract.roles, [
    'authority-issuer', 'discovery-session', 'localization-writer', 'main-validator',
  ]);
});

test('operation map resolves real prompts and preserves writer-validator separation', async () => {
  const contract = await readJson('contract.json');
  assert.deepEqual(contract.operations.map(({id}) => id), [
    'prepare-bootstrap', 'prepare-review-repair', 'prepare-authorized-update',
    'prepare-change-triggered', 'audit', 'write', 'revalidate',
  ]);
  for (const operation of contract.operations) {
    assert.equal((await stat(join(PACKAGE_ROOT, operation.prompt))).isFile(), true, operation.id);
    assert.equal(contract.roles.includes(operation.role), true, operation.id);
  }
  const writer = contract.operations.find(({id}) => id === 'write');
  const validator = contract.operations.find(({id}) => id === 'revalidate');
  assert.equal(writer.role, 'localization-writer');
  assert.equal(writer.writesLocaleResources, true);
  assert.equal(validator.role, 'main-validator');
  assert.equal(validator.writesLocaleResources, false);
  assert.notEqual(writer.prompt, validator.prompt);
});

test('record contracts bind structured templates and real headings', async () => {
  const contract = await readJson('contract.json');
  assert.deepEqual(contract.records.map(({id}) => id), [
    'lifecycle', 'writer-authority-and-return', 'independent-revalidation',
  ]);
  for (const record of contract.records) {
    const source = await readFile(join(PACKAGE_ROOT, record.template), 'utf8');
    const actualHeadings = headings(source);
    for (const required of record.requiredHeadings) {
      assert.equal(actualHeadings.has(required), true, `${record.id}: ${required}`);
    }
  }
});

test('status and evidence vocabularies are closed and role-bound', async () => {
  const {
    portability, transitionModel, semanticReview, kernelDecision,
    statusVocabulary, evidenceKinds,
  } = await readJson('contract.json');
  assert.deepEqual(portability, {localeCountFixed: false, frameworkNeutral: true});
  assert.deepEqual(transitionModel, {
    owningTrigger: 'S0-to-S1',
    localizationCorrection: 'S1-to-S2',
    noCorrection: 'S1-to-S1-coherent-empty',
    correctionDeniesSource: true,
  });
  assert.deepEqual(semanticReview, {
    independent: true,
    qualifiedReviewerKinds: ['human', 'automated-system'],
  });
  assert.deepEqual(kernelDecision, {
    acceptMeans: 'eligible-for-independent-localization-revalidation',
    establishesLifecycleCurrentness: false,
  });
  assert.deepEqual(statusVocabulary.candidateClasses, [
    'source-verified-local-fix', 'context-allowed-difference',
    'needs-source-verification', 'needs-policy-or-authority-decision',
  ]);
  assert.deepEqual(statusVocabulary.localeStates, [
    'required', 'optional', 'intentionally-excluded', 'unchecked', 'blocked', 'partial',
  ]);
  assert.equal(statusVocabulary.lifecycleField, 'localization-current');
  assert.equal(statusVocabulary.currentnessAuthorityRole, 'main-validator');
  assert.deepEqual(evidenceKinds.map(({id}) => id), [
    'structural', 'independent-semantic', 'runner-event',
  ]);
  assert.equal(evidenceKinds.find(({id}) => id === 'runner-event').isCheckEvidence, false);
});
