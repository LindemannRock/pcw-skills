# Contributing to PCW Skills

Use Node.js 22 or later and npm. CI runs Node.js 26. Keep [pcw](https://github.com/LindemannRock/pcw) beside this repository for the kernel contract tests. Run `npm ci` and `npm test` here. Maintainers can push directly to `main`. External contributors can open a pull request.

Edit the canonical guide under `specifications/`. Review changes to the distribution inventory and catalog digests. Run `node scripts/sync-skill-references.mjs` to refresh the installed copies and review the diff. Test the affected skill in a fresh session.

## Commits

A normal `npm ci` installs the hooks locally. Existing hooks and custom hook paths are preserved. Use `npm run hooks:install` to retry setup or call both scripts from your existing hooks. To skip installation, set `PCW_SKIP_HOOKS=1`.

Pre-commit checks staged whitespace, JSON, JavaScript module syntax and skill headers. Commit messages use a concrete lowercase action, up to 100 characters without a trailing period. Use a [listed scope](.githooks/commit-scopes) or omit it.

- **Product changes** include skill entry points, bundled references, workflow specifications, the catalog and the source inventory. Use `feat` for a capability or `fix` for a correction. The other visible types are `perf`, `security` and `revert`. Review the actual version and changelog in Release Please. A visible type alone does not guarantee a release.
- **Tests only** use `test`. Contributor tooling alone uses `chore`, `ci` or `revert`. Use `docs` for standalone contributor guidance. When shipping changes with tests or documentation, classify the whole commit by its user impact.
- **Examples** include `fix(agents): correct the skill installation path` and `test(hooks): reject maintenance labels on shipped skills`.

During 0.x, discuss incompatible changes first and omit breaking markers. Git merge, revert and autosquash subjects pass through. The main scope is reserved for generated release titles. Hooks cannot infer intent from every diff. Check the staged changes and verify the expected release PR appears after pushing.

## Releases

CI tests pushes to main and pull requests. Release Please dispatches CI for its release branch. Verify the exact commit, manifest, package and lockfile versions and changelog before manually merging the release PR. Merging creates a GitHub release and tag for all four skills. The repository has no npm publication step.

Issue intake uses the form title prefix to label reports and assigns new unowned issues to the maintainer. Use [private reporting](SECURITY.md) for vulnerabilities.
