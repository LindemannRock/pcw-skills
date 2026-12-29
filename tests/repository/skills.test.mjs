/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFile, readdir} from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../../', import.meta.url);
const read = path => readFile(new URL(path, root), 'utf8');

test('each catalog workflow has a discoverable skill and a working README link', async () => {
  const {workflows} = JSON.parse(await read('specifications/catalog.json'));
  const names = workflows.map(({id}) => `pcw-${id}`).sort();
  const entries = await readdir(new URL('skills/', root), {withFileTypes: true});
  assert.deepEqual(entries.filter(e => e.isDirectory()).map(e => e.name).sort(), names);
  const readme = await read('README.md');
  for (const name of names) {
    const path = `skills/${name}/SKILL.md`;
    const skill = await read(path);
    const header = skill.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/u);
    assert.ok(header, path);
    assert.ok(header[1].split(/\r?\n/u).includes(`name: ${name}`), path);
    assert.match(header[1], /^description: \S.+$/mu, path);
    assert.ok(readme.includes(`[${name}](${path})`), path);
  }
});

test('installed references reproduce exactly the portable workflow inventory', async () => {
  const inventory = JSON.parse(await read('distribution-files.json'));
  const {workflows} = JSON.parse(await read('specifications/catalog.json'));
  for (const {id} of workflows) {
    const source = `specifications/${id}/`;
    const target = `skills/pcw-${id}/references/`;
    const expected = inventory.filter(p => p.startsWith(source)).map(p => p.slice(source.length));
    const actual = [];
    async function visit(folder) {
      const entries = await readdir(new URL(target + folder, root), {withFileTypes: true});
      for (const entry of entries) {
        const relative = folder + entry.name;
        if (entry.isDirectory()) await visit(relative + '/');
        else {
          assert.ok(entry.isFile(), relative);
          if (entry.name !== '.DS_Store') actual.push(relative);
        }
      }
    }
    await visit('');
    assert.deepEqual(actual.sort(), expected.sort(), id);
    for (const path of expected) {
      assert.deepEqual(await readFile(new URL(target + path, root)),
        await readFile(new URL(source + path, root)), target + path);
    }
    assert.ok((await read(`skills/pcw-${id}/SKILL.md`)).includes('(references/workflow.md)'));
  }
});

test('every installed method exposes criteria and a durable decision record', async () => {
  const methods = {audit: ['pre-release-audit', 'post-release-audit'], documentation: ['lifecycle-record'],
    localization: ['lifecycle-record'], release: ['lifecycle-readiness-record']};
  for (const [name, templates] of Object.entries(methods)) {
    const dir = 'skills/pcw-' + name;
    assert.match(await read(dir + '/SKILL.md'), /references\/workflow.md#select-applicable-criteria/u);
    assert.match(await read(dir + '/references/workflow.md'), /## Select applicable criteria/u);
    for (const template of templates) {
      const record = await read(dir + '/references/templates/' + template + '.md');
      assert.match(record, /Source, version and criterion.*Evidence and result.*Recheck trigger/u);
      if (name === 'audit') assert.match(record, /Stable area ID.*Exact claim.*predecessors/u);
    }
  }
  const start = await read('specifications/audit/prompts/start-audit.md');
  for (const file of await readdir(new URL('specifications/audit/standards/', root))) {
    if (file.endsWith('.md')) assert.ok(start.includes('standards/' + file), file);
  }
});
