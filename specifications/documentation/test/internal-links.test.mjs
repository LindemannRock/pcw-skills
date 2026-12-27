/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {access, readFile, readdir} from 'node:fs/promises';
import {dirname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function markdownFiles(directory) {
  const files = [];
  const entries = await readdir(directory, {withFileTypes: true});
  for (const entry of entries) {
    const target = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(target));
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(target);
  }
  return files;
}

test('all relative Markdown links resolve inside the documentation workflow package', async () => {
  const failures = [];
  for (const file of await markdownFiles(PACKAGE_ROOT)) {
    const source = await readFile(file, 'utf8');
    for (const match of source.matchAll(/\[[^\]]*\]\(([^)]+)\)/gu)) {
      const link = match[1];
      if (/^(?:[a-z]+:|#)/iu.test(link)) continue;
      const path = decodeURIComponent(link.split('#', 1)[0]);
      const target = resolve(dirname(file), path);
      const relativeTarget = relative(PACKAGE_ROOT, target);
      if (isAbsolute(relativeTarget) || relativeTarget === '..' || relativeTarget.startsWith(`..${sep}`)) {
        failures.push(`${file}: link escapes package: ${link}`);
        continue;
      }
      try {
        await access(target);
      } catch {
        failures.push(`${file}: missing target: ${link}`);
      }
    }
  }
  assert.deepEqual(failures, []);
});

test('documentation contract excludes obsolete authority and human-only requirements', async () => {
  const prohibited = [
    'outside the writer and validator',
    'cannot create or expand that authority',
    'required human-review',
    'required human review',
    'human-review records',
    'human-review requests',
    'human usefulness',
  ];
  const failures = [];
  for (const file of await markdownFiles(PACKAGE_ROOT)) {
    const source = (await readFile(file, 'utf8')).toLowerCase();
    for (const phrase of prohibited) {
      if (source.includes(phrase)) failures.push(`${file}: prohibited phrase: ${phrase}`);
    }
  }
  assert.deepEqual(failures, []);
});

test('portable documentation Markdown excludes private, vendor, framework, and agent leakage', async () => {
  const prohibited = [
    /\/users\//iu,
    new RegExp(['cra', 'ftcms'].join(''), 'iu'),
    new RegExp(['linde', 'mann'].join(''), 'iu'),
    new RegExp(['co', 'dex'].join(''), 'iu'),
    new RegExp(['open', 'ai'].join(''), 'iu'),
    new RegExp(['clau', 'de'].join(''), 'iu'),
    new RegExp(`\\.${['ph', 'p'].join('')}\\b`, 'iu'),
  ];
  const failures = [];
  for (const file of await markdownFiles(PACKAGE_ROOT)) {
    const source = await readFile(file, 'utf8');
    for (const pattern of prohibited) {
      if (pattern.test(source)) failures.push(`${file}: prohibited contract leakage: ${pattern}`);
    }
  }
  assert.deepEqual(failures, []);
});
