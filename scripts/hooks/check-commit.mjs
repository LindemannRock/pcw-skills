/** @copyright Copyright (c) 2026 LindemannRock */
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';

const scopes = readFileSync(new URL('../../.githooks/commit-scopes', import.meta.url), 'utf8').trim().split(/\s+/);
const fail = message => { console.error('commit-msg: ' + message); process.exit(1); };
const lines = readFileSync(process.argv[2], 'utf8').split(/\r?\n/).filter(line => line.trim() && !line.startsWith('#'));
const subject = lines[0] ?? '';
if (/^(Merge |Revert "|fixup! |squash! |amend! )/.test(subject)) process.exit(0);
const match = /^(feat|fix|security|perf|revert|docs|style|chore|refactor|test|build|ci)(?:\(([a-z0-9-]+)\))?(!)?: (\S.*)$/.exec(subject);
if (!match || subject.length > 100 || subject.endsWith('.')) fail('Use type(scope): concrete action, up to 100 characters without a trailing period.');
const [, type, scope, breaking, description] = match;
const releaseTitle = /^chore\(main\): release \d+\.\d+\.\d+$/.test(subject);
if (scope && !scopes.includes(scope) && !releaseTitle) fail('Choose a scope from .githooks/commit-scopes or omit it.');
if (!/^[a-z]/.test(description) || /(?:^| and )(?:update|improve|change|tweak|adjust|enhance|modify|refine|misc|clean up|work on)\b/.test(description)) fail('Start with a specific lowercase verb.');
if (breaking || lines.some(line => /^BREAKING[ -]CHANGE:/.test(line))) {
  const {version} = JSON.parse(execFileSync('git', ['show', ':package.json'], {encoding:'utf8'}));
  if (!/^[1-9]\d*\./.test(version)) fail('Breaking markers are disabled for 0.x.');
}
const paths = execFileSync('git', ['diff', '--cached', '--name-only', '--no-renames', '-z'], {encoding:'utf8'}).split('\0').filter(Boolean);
const isTest = path => /(^|\/)tests?\/|\.test\.mjs$/.test(path);
const tooling = path => /^(\.githooks|\.github|\.vscode|scripts)\//.test(path);
const shipped = path => !isTest(path) && /^(?:skills\/|specifications\/|pcw-source\.json$|distribution-files\.json$)/.test(path);
if (paths.length && paths.every(isTest) && type !== 'test') fail('Use test for tests alone.');
if (paths.length && paths.every(tooling) && !['chore', 'ci', 'revert'].includes(type)) {
  fail('Use chore or ci for contributor tooling.');
}
const product = paths.find(shipped);
if (product && !['feat', 'fix', 'security', 'perf', 'revert'].includes(type)) {
  fail(product + ' ships to users. Choose a release type (feat, fix, security, perf or revert).');
}
