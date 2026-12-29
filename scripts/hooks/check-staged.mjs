/** @copyright Copyright (c) 2026 LindemannRock */
import {execFileSync} from 'node:child_process';

const git = (...args) => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 32 * 1024 * 1024});
const paths = git('diff', '--cached', '--name-only', '--no-renames', '--diff-filter=ACMT', '-z').split('\0').filter(Boolean);
for (const path of paths) {
  if (!/\.(?:mjs|cjs|json)$|(?:^|\/)SKILL\.md$/u.test(path)) continue;
  try {
    const input = git('show', ':' + path);
    if (path.endsWith('.json')) JSON.parse(input);
    else if (path.endsWith('SKILL.md')) {
      const header = input.replaceAll('\r\n', '\n').match(/^---\n([\s\S]+?)\n---\n/u)?.[1];
      const name = path.split('/').at(-2);
      if (!header?.split('\n').includes('name: ' + name) || !/^description: \S/mu.test(header)) {
        throw Error('Expected a skill name matching its folder and a description.');
      }
    } else {
      const mode = path.endsWith('.mjs') ? 'module' : 'commonjs';
      execFileSync(process.execPath, ['--check', '--input-type=' + mode], {input, stdio: ['pipe', 'ignore', 'pipe']});
    }
  } catch (error) {
    console.error('pre-commit: ' + path + ': ' + error.message);
    process.exit(1);
  }
}
