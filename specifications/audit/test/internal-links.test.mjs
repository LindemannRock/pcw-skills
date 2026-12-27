/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {access, readFile, readdir} from 'node:fs/promises';
import {dirname, isAbsolute, join, relative, resolve, sep} from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';

const PACKAGE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

async function markdownFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    const target = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(target));
    else if (entry.isFile() && entry.name.endsWith('.md')) files.push(target);
  }
  return files;
}

async function portableTextFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, {withFileTypes: true})) {
    if (entry.name === 'test' || entry.name === 'package.json') continue;
    const target = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await portableTextFiles(target));
    else if (entry.isFile() && /\.(?:json|md|tsv)$/u.test(entry.name)) files.push(target);
  }
  return files;
}

test('all relative Markdown links resolve inside the audit workflow package', async () => {
  const failures = [];
  for (const file of await markdownFiles(PACKAGE_ROOT)) {
    const source = await readFile(file, 'utf8');
    for (const match of source.matchAll(/\[[^\]]*\]\(([^)]+)\)/gu)) {
      const link = match[1];
      if (/^(?:[a-z]+:|#)/iu.test(link)) continue;
      const target = resolve(dirname(file), decodeURIComponent(link.split('#', 1)[0]));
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

test('portable audit records contain no host-private absolute paths', async () => {
  const failures = [];
  for (const file of await portableTextFiles(PACKAGE_ROOT)) {
    const source = await readFile(file, 'utf8');
    if (/\/Users\/|[A-Za-z]:\\/u.test(source)) failures.push(relative(PACKAGE_ROOT, file));
  }
  assert.deepEqual(failures, []);
});
