/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';

const read = path => readFileSync(new URL('../../' + path, import.meta.url), 'utf8');
const json = path => JSON.parse(read(path));

test('the GitHub release version agrees with both lock entries and the newest changelog entry', () => {
  const {version, private: internal} = json('package.json');
  const lock = json('package-lock.json');
  assert.equal(internal, true);
  assert.equal(json('.release-please-manifest.json')['.'], version);
  assert.equal(lock.version, version);
  assert.equal(lock.packages[''].version, version);
  const newest = read('CHANGELOG.md').match(/^## \[?([0-9]+\.[0-9]+\.[0-9]+)(?:\]| )/mu);
  assert.equal(newest?.[1], version);
});
