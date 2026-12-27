/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, opendir, readFile, rm, stat, symlink, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

import {getCraftPluginProfile} from '@proof-carrying-workflows/craft-plugin-profile';

const root = fileURLToPath(new URL('../../', import.meta.url));
const catalogPath = path.join(root, 'specifications/catalog.json');
const expectedCatalogKeys = ['digest', 'format', 'version', 'workflows'];
const expectedDigestKeys = ['algorithm', 'exclusions', 'scope', 'serialization'];
const expectedWorkflowKeys = ['adoptionGuide', 'contentDigest', 'entrypoint', 'id', 'version'];
const digestPattern = /^sha256:[0-9a-f]{64}$/u;

async function readCatalog() {
  return JSON.parse(await readFile(catalogPath, 'utf8'));
}

function assertExactKeys(value, expected, label) {
  assert.deepEqual(Object.keys(value).sort(), expected, `${label} has an unexpected shape`);
}

function assertSafeRelativePath(value, label) {
  assert.equal(typeof value, 'string', `${label} must be a string`);
  assert.notEqual(value, '');
  assert.equal(value.includes('\\'), false, `${label} must use portable separators`);
  assert.equal(path.posix.isAbsolute(value), false, `${label} must be relative`);
  assert.equal(path.posix.normalize(value), value, `${label} must already be normalized`);
  assert.equal(value.split('/').some((segment) => segment === '.' || segment === '..'), false, `${label} may not traverse`);
  assert.equal(/[\u0000-\u001f\u007f]/u.test(value), false, `${label} may not contain control characters`);
}

function compareUtf8(left, right) {
  return Buffer.compare(Buffer.from(left), Buffer.from(right));
}

async function collectBundleFiles(workflow, repositoryRoot = root) {
  const bundleRoot = path.posix.dirname(workflow.entrypoint);
  assert.equal(path.posix.dirname(workflow.adoptionGuide), bundleRoot, `${workflow.id} guides must share one bundle root`);
  assertSafeRelativePath(bundleRoot, `${workflow.id}.bundleRoot`);
  const files = [];

  async function visit(relativeDirectory = '') {
    const absoluteDirectory = path.join(repositoryRoot, bundleRoot, relativeDirectory);
    const directory = await opendir(absoluteDirectory);
    for await (const entry of directory) {
      const bundlePath = relativeDirectory === '' ? entry.name : `${relativeDirectory}/${entry.name}`;
      assertSafeRelativePath(bundlePath, `${workflow.id}.bundlePath`);
      if (entry.isDirectory()) await visit(bundlePath);
      else if (entry.isFile()) {
        // Finder metadata belongs to the checkout, never the portable bundle.
        // Only skip regular files; links must still fail the entry checks.
        if (entry.name === '.DS_Store') continue;
        if (bundlePath !== 'package.json' && !bundlePath.startsWith('test/')) files.push(`${bundleRoot}/${bundlePath}`);
      } else throw new Error(`workflow bundle contains unsupported entry: ${bundleRoot}/${bundlePath}`);
    }
  }

  await visit();
  files.sort(compareUtf8);
  assert.ok(files.includes(workflow.entrypoint), `${workflow.id} entrypoint is excluded from its bundle`);
  assert.ok(files.includes(workflow.adoptionGuide), `${workflow.id} adoption guide is excluded from its bundle`);
  return files;
}

async function digestWorkflow(workflow, repositoryRoot = root, expectedFiles) {
  const files = await collectBundleFiles(workflow, repositoryRoot);
  if (expectedFiles) assert.deepEqual(files, expectedFiles, `${workflow.id} source and distribution inventories differ`);
  const hash = createHash('sha256');
  hash.update('proof-carrying-workflows.workflow-bundle\0v1\0');
  for (const relativePath of files) {
    const bytes = await readFile(path.join(repositoryRoot, relativePath));
    hash.update(`${Buffer.byteLength(relativePath)}\0${relativePath}\0${bytes.byteLength}\0`);
    hash.update(bytes);
    hash.update('\0');
  }
  return `sha256:${hash.digest('hex')}`;
}

test('workflow catalog has one exact versioned schema', async () => {
  const catalog = await readCatalog();
  assertExactKeys(catalog, expectedCatalogKeys, 'catalog');
  assert.equal(catalog.format, 'proof-carrying-workflows.workflow-catalog');
  assert.equal(catalog.version, '1');
  assertExactKeys(catalog.digest, expectedDigestKeys, 'catalog digest contract');
  assert.deepEqual(catalog.digest, {
    algorithm: 'sha256',
    serialization: 'pcw-workflow-bundle-path-length-bytes-v1',
    scope: 'entrypoint-directory-recursive',
    exclusions: ['package.json', 'test/**'],
  });
  assert.ok(Array.isArray(catalog.workflows));
  assert.ok(catalog.workflows.length > 0);
  for (const workflow of catalog.workflows) assertExactKeys(workflow, expectedWorkflowKeys, `workflow ${workflow.id}`);
});

function checkCatalogEntries(workflows) {
  const ids = new Set();
  for (const {id, version} of workflows) {
    assert.match(id, /^[a-z][a-z0-9-]*$/u);
    assert.ok(!ids.has(id), `Duplicate workflow ${id}`);
    ids.add(id);
    assert.equal(version, '1', `Unsupported version for ${id}`);
  }
  return ids;
}

function checkCraftCoverage(ids) {
  for (const {id} of getCraftPluginProfile().workflows) {
    assert.ok(ids.has(id), `Missing Craft workflow ${id}`);
  }
}

test('Craft can select its workflows from a larger catalog in any order', async () => {
  const {workflows} = await readCatalog();
  checkCraftCoverage(checkCatalogEntries(workflows));
  const extra = {id: 'example-project-check', version: '1'};
  checkCraftCoverage(checkCatalogEntries([extra, ...workflows.slice().reverse()]));
});

test('catalog rejects duplicate IDs and unsupported versions, and Craft requires all its guides', async () => {
  const {workflows} = await readCatalog();
  const required = getCraftPluginProfile().workflows[0].id;
  assert.throws(() => checkCatalogEntries([...workflows, workflows[0]]), /Duplicate workflow/u);
  assert.throws(() => checkCatalogEntries([{id: required, version: '2'}]), /Unsupported version/u);
  const remaining = checkCatalogEntries(workflows.filter(({id}) => id !== required));
  assert.throws(() => checkCraftCoverage(remaining), /Missing Craft workflow/u);
});

test('each workflow guide directory has a catalog entry', async () => {
  const {workflows} = await readCatalog();
  const ids = checkCatalogEntries(workflows);
  const directory = await opendir(path.dirname(catalogPath));
  for await (const entry of directory) {
    if (entry.isDirectory()) assert.ok(ids.has(entry.name), `Unlisted workflow directory ${entry.name}`);
  }
});

test('workflow catalog paths are safe, canonical, and present', async () => {
  const catalog = await readCatalog();
  for (const workflow of catalog.workflows) {
    for (const member of ['entrypoint', 'adoptionGuide']) {
      const relativePath = workflow[member];
      assertSafeRelativePath(relativePath, `${workflow.id}.${member}`);
      assert.equal(relativePath, `specifications/${workflow.id}/${member === 'entrypoint' ? 'workflow.md' : 'adopting-the-workflow.md'}`);
      assert.equal((await stat(path.join(root, relativePath))).isFile(), true);
    }
  }
});

test('workflow content digests reproduce from complete portable specification bundles', async () => {
  const catalog = await readCatalog();
  const inputs = JSON.parse(await readFile(path.join(root, 'packages/product/cli/scripts/distribution-files.json'), 'utf8'));
  for (const workflow of catalog.workflows) {
    const prefix = path.posix.dirname(workflow.entrypoint) + '/';
    const shipped = inputs.filter(file => file.startsWith(prefix)).sort(compareUtf8);
    assert.match(workflow.contentDigest, digestPattern);
    assert.equal(workflow.contentDigest, await digestWorkflow(workflow, root, shipped), workflow.id);
  }
});

test('workflow bundle digests detect included add, change, and removal but exclude package development files', async (context) => {
  const fixtureRoot = await mkdtemp(path.join(tmpdir(), 'pcw-workflow-catalog-'));
  context.after(() => rm(fixtureRoot, {recursive: true, force: true}));
  const bundleRoot = path.join(fixtureRoot, 'specifications/audit');
  await mkdir(path.join(bundleRoot, 'standards'), {recursive: true});
  await mkdir(path.join(bundleRoot, 'test'), {recursive: true});
  await writeFile(path.join(bundleRoot, 'workflow.md'), 'workflow\n');
  await writeFile(path.join(bundleRoot, 'adopting-the-workflow.md'), 'adoption\n');
  await writeFile(path.join(bundleRoot, 'standards/rule.md'), 'rule one\n');
  await writeFile(path.join(bundleRoot, 'package.json'), '{"private":true}\n');
  await writeFile(path.join(bundleRoot, 'test/contract.test.mjs'), 'test content\n');
  const workflow = {
    id: 'audit',
    entrypoint: 'specifications/audit/workflow.md',
    adoptionGuide: 'specifications/audit/adopting-the-workflow.md',
  };

  const baseline = await digestWorkflow(workflow, fixtureRoot);
  await writeFile(path.join(bundleRoot, '.DS_Store'), 'local metadata');
  await writeFile(path.join(bundleRoot, 'standards/.DS_Store'), 'nested metadata');
  assert.equal(await digestWorkflow(workflow, fixtureRoot), baseline);
  await writeFile(path.join(bundleRoot, 'standards/.rule.md'), 'not metadata');
  assert.notEqual(await digestWorkflow(workflow, fixtureRoot), baseline);
  await rm(path.join(bundleRoot, 'standards/.rule.md'));
  await writeFile(path.join(bundleRoot, 'standards/rule.md'), 'rule two\n');
  assert.notEqual(await digestWorkflow(workflow, fixtureRoot), baseline);
  await writeFile(path.join(bundleRoot, 'standards/rule.md'), 'rule one\n');
  await writeFile(path.join(bundleRoot, 'new-prompt.md'), 'new prompt\n');
  assert.notEqual(await digestWorkflow(workflow, fixtureRoot), baseline);
  await rm(path.join(bundleRoot, 'new-prompt.md'));
  await rm(path.join(bundleRoot, 'standards/rule.md'));
  assert.notEqual(await digestWorkflow(workflow, fixtureRoot), baseline);
  await writeFile(path.join(bundleRoot, 'standards/rule.md'), 'rule one\n');
  await writeFile(path.join(bundleRoot, 'package.json'), '{"private":false}\n');
  await writeFile(path.join(bundleRoot, 'test/contract.test.mjs'), 'changed test content\n');
  assert.equal(await digestWorkflow(workflow, fixtureRoot), baseline);
});

test('workflow bundle scanning rejects symbolic links and non-regular entries', async (context) => {
  const fixtureRoot = await mkdtemp(path.join(tmpdir(), 'pcw-workflow-catalog-'));
  context.after(() => rm(fixtureRoot, {recursive: true, force: true}));
  const bundleRoot = path.join(fixtureRoot, 'specifications/audit');
  await mkdir(bundleRoot, {recursive: true});
  await writeFile(path.join(bundleRoot, 'workflow.md'), 'workflow\n');
  await writeFile(path.join(bundleRoot, 'adopting-the-workflow.md'), 'adoption\n');
  for (const name of ['linked-workflow.md', '.DS_Store']) {
    const link = path.join(bundleRoot, name);
    await symlink('workflow.md', link);
    await assert.rejects(() => digestWorkflow({
      id: 'audit',
      entrypoint: 'specifications/audit/workflow.md',
      adoptionGuide: 'specifications/audit/adopting-the-workflow.md',
    }, fixtureRoot), /unsupported entry/u);
    await rm(link);
  }
});
