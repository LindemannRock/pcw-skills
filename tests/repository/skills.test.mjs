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
