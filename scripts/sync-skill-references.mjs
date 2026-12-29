/** @copyright Copyright (c) 2026 LindemannRock */
import {copyFile, mkdir, readFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const inventory = JSON.parse(await readFile(join(root, 'distribution-files.json'), 'utf8'));
for (const file of inventory) {
  if (file === 'specifications/catalog.json') continue;
  const [base, id, ...parts] = file.split('/');
  if (base !== 'specifications' || !/^[a-z-]+$/u.test(id) || !parts.length ||
      parts.some(part => !part || part === '.' || part === '..' || part.includes('\\'))) {
    throw new Error(`Invalid reference path ${file}`);
  }
  const target = join(root, 'skills', `pcw-${id}`, 'references', ...parts);
  await mkdir(dirname(target), {recursive: true});
  await copyFile(join(root, file), target);
}
