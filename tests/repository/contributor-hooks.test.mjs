/** @copyright Copyright (c) 2026 LindemannRock */
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';

test('contributor hooks preserve existing configuration and check staged commits', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'pcw-hooks-'));
  try {
    const env = {...process.env, GIT_CONFIG_NOSYSTEM:'1', GIT_CONFIG_GLOBAL:'/dev/null'};
    for (const key of Object.keys(env)) {
      if (/^GIT_(DIR|WORK_TREE|INDEX_FILE|COMMON_DIR|CONFIG_COUNT)$/.test(key)) delete env[key];
    }
    delete env.CI;
    delete env.PCW_SKIP_HOOKS;
    const run = (cmd, ...args) => execFileSync(cmd, args, {cwd, env, encoding:'utf8', stdio:'pipe'}).trim();
    const git = (...args) => run('git', ...args);
    const install = () => run(process.execPath, 'scripts/hooks/install-hooks.mjs');
    git('init', '-q');
    git('config', 'user.name', 'Fixture');
    git('config', 'user.email', 'fixture@example.invalid');
    cpSync(new URL('../../.githooks', import.meta.url), join(cwd, '.githooks'), {recursive:true});
    mkdirSync(join(cwd, 'scripts/hooks'), {recursive:true});
    for (const name of ['install-hooks.mjs', 'check-commit.mjs', 'check-staged.mjs']) {
      cpSync(new URL('../../scripts/hooks/' + name, import.meta.url), join(cwd, 'scripts/hooks', name));
    }
    writeFileSync(join(cwd, 'package.json'), '{"version":"0.1.0"}');
    git('config', 'core.hooksPath', 'custom');
    install();
    assert.equal(git('config', 'core.hooksPath'), 'custom');
    git('config', '--unset', 'core.hooksPath');
    install();
    assert.equal(git('config', 'core.hooksPath'), '.githooks');
    const commit = subject => git('commit', '-qm', subject);
    git('add', 'scripts');
    assert.throws(() => commit('feat(skills): add contributor hooks'), /tooling/);
    assert.throws(() => commit('test: install hooks'), /tooling/);
    commit('chore(hooks): check staged messages');
    mkdirSync(join(cwd, '.github/workflows'), {recursive:true});
    writeFileSync(join(cwd, '.github/workflows/check.yml'), 'name: check\n');
    git('add', '.github');
    assert.throws(() => commit('feat: add CI'), /tooling/);
    commit('chore(ci): add CI');
    git('add', 'package.json');
    writeFileSync(join(cwd, 'package.json'), '{"version":"1.0.0"}');
    for (const message of ['feat!: drop interface', 'feat: drop interface\n\nBREAKING CHANGE: retire API', 'feat: drop interface\n\nBREAKING-CHANGE: retire API']) {
      assert.throws(() => commit(message), /disabled for 0.x/);
    }
    for (const description of ['123', '_bad', 'Add checks']) {
      assert.throws(() => commit('fix: ' + description), /verb/);
    }
    assert.throws(() => commit('chore(main): add task'), /scope/);
    assert.throws(() => commit('fix(unknown): guard record'), /scope/);
    assert.throws(() => commit('fix(skills): update checks'), /verb/);
    commit('chore(release): request first PCW release\n\nRelease-As: 0.20.0');
    assert.equal(JSON.parse(git('show', 'HEAD:package.json')).version, '0.1.0');
    git('add', 'package.json');
    writeFileSync(join(cwd, 'package.json'), '{"version":"0.1.0"}');
    commit('feat!: drop interface');
    assert.equal(JSON.parse(git('show', 'HEAD:package.json')).version, '1.0.0');
    for (const message of ['amend! fix: add check', 'fixup! fix: add check', 'squash! fix: add check', 'chore(main): release 0.20.0']) {
      git('commit', '--allow-empty', '-qm', message);
    }
    mkdirSync(join(cwd, 'tests/repository'), {recursive:true});
    writeFileSync(join(cwd, 'tests/repository/hooks.test.mjs'), 'test\n');
    git('add', 'tests');
    commit('test(hooks): cover hooks');
    const file = join(cwd, 'example.test.mjs');
    writeFileSync(file, 'test  \n');
    git('add', 'example.test.mjs');
    assert.throws(() => commit('test: cover CLI'), /trailing whitespace/);
    writeFileSync(file, 'test\n');
    git('add', 'example.test.mjs');
    assert.throws(() => commit('feat(skills): add coverage'), /tests alone/);
    commit('test(skills): cover installation');

    // Check the index even when the working copy has already been repaired.
    writeFileSync(join(cwd, 'bad.json'), '{');
    git('add', 'bad.json');
    writeFileSync(join(cwd, 'bad.json'), '{}');
    assert.throws(() => commit('chore: validate metadata'), /bad.json/);
    git('add', 'bad.json');
    commit('chore: validate metadata');
    writeFileSync(join(cwd, 'bad.mjs'), 'let =');
    git('add', 'bad.mjs');
    assert.throws(() => commit('chore: validate syntax'), /bad.mjs/);
    git('rm', '-f', 'bad.mjs');

    const folder = 'skills/pcw-audit';
    mkdirSync(join(cwd, folder), {recursive:true});
    const skill = join(cwd, folder, 'SKILL.md');
    writeFileSync(skill, '---\nname: wrong\ndescription: Test\n---\n');
    git('add', folder);
    assert.throws(() => commit('fix(agents): repair metadata'), /matching its folder/);
    writeFileSync(skill, '---\nname: pcw-audit\ndescription: Test\n---\n');
    git('add', folder);
    for (const msg of ['chore: use pcw as the single core skill identifier', 'ci: rename skill', 'docs: rename skill']) {
      assert.throws(() => commit(msg), /ships to users/);
    }
    commit('fix(agents): correct the skill identifier');
    git('rm', folder + '/SKILL.md');
    git('add', 'package.json');
    assert.throws(() => commit('chore: retire the old skill'), /ships to users/);
    commit('feat(agents): replace the old skill');
  } finally {
    rmSync(cwd, {recursive:true, force:true});
  }
});
