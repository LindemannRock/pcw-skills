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
    const target = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await portableTextFiles(target));
    else if (entry.isFile() && /\.(?:md|tsv|json|mjs)$/u.test(entry.name)) files.push(target);
  }
  return files;
}

test('all relative Markdown links resolve inside the release workflow package', async () => {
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

test('all portable package text excludes private paths and fixed vendor, framework, or catalog assumptions', async () => {
  const prohibited = [
    /\/users\//iu,
    new RegExp(['cra', 'ftcms'].join(''), 'iu'),
    new RegExp(['linde', 'mann'].join(''), 'iu'),
    new RegExp(['git', 'hub'].join(''), 'iu'),
    new RegExp(['pack', 'agist'].join(''), 'iu'),
    new RegExp(['plugin', ' store'].join(''), 'iu'),
    new RegExp(['com', 'poser'].join(''), 'iu'),
    new RegExp(['release', ' please'].join(''), 'iu'),
    new RegExp(['dd', 'ev'].join(''), 'iu'),
    new RegExp(`\\b${['ph', 'p'].join('')}\\b`, 'iu'),
    new RegExp(['co', 'dex'].join(''), 'iu'),
    new RegExp(['open', 'ai'].join(''), 'iu'),
    new RegExp(['clau', 'de'].join(''), 'iu'),
    new RegExp(['required hu', 'man review'].join(''), 'iu'),
    new RegExp(['hu', 'man-only'].join(''), 'iu'),
    new RegExp(`\.${['ph', 'p'].join('')}\b`, 'iu'),
  ];
  const failures = [];
  for (const file of await portableTextFiles(PACKAGE_ROOT)) {
    const text = await readFile(file, 'utf8');
    // Exempt only source attribution and the exact private package identifiers used by tests.
    const header = '/** @copyright Copyright (c) 2026 ' + ['Linde', 'mannRock'].join('') + ' */\n';
    let source = file.endsWith('.mjs') && text.startsWith(header) ? text.slice(header.length) : text;
    const prefix = '@' + ['linde', 'mannrock'].join('') + '/pcw-';
    if (file === join(PACKAGE_ROOT, 'package.json')) {
      assert.equal(JSON.parse(source).name, prefix + 'release');
      source = source.replace(`"${prefix}release"`, '""').replace(`"${prefix}kernel":`, '"kernel":');
    } else if (file === join(PACKAGE_ROOT, 'test/kernel-mapping.test.mjs')) {
      source = source.replace(`import {evaluate} from '${prefix}kernel';`, '');
    }
    for (const pattern of prohibited) {
      if (pattern.test(source)) failures.push(`${file}: prohibited contract leakage: ${pattern}`);
    }
  }
  assert.deepEqual(failures, []);
});

test('portable contract states limitations and does not claim standalone readiness', async () => {
  const {productBoundary} = JSON.parse(
    await readFile(join(PACKAGE_ROOT, 'contract.json'), 'utf8'),
  );
  assert.deepEqual(productBoundary.provides, [
    'specification',
    'record-set',
    'prompts',
    'example',
    'executable-mapping-tests',
  ]);
  assert.deepEqual(productBoundary.doesNotProvide, [
    'hostile-code-sandbox',
    'build-system',
    'package-manager',
    'test-harness',
    'vulnerability-scanner',
    'signer',
    'attestor',
    'publisher',
    'deployment-system',
    'catalog-client',
    'semantic-or-product-oracle',
  ]);
  assert.equal(productBoundary.licenseDeclared, true);
  assert.equal(productBoundary.standaloneDistributionDeclared, false);
  assert.equal(productBoundary.publicationReadinessDeclared, false);
  assert.equal(productBoundary.productAvailabilityDeclared, false);
  assert.equal(productBoundary.version1EvidenceAndEvaluationIntegrity, 'unkeyed');
  assert.equal(
    productBoundary.version1EvidenceAndEvaluationArtifactsCryptographicallyLinked,
    false,
  );
});
