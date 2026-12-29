# PCW Skills

Choose a guide when it fits your project. Each guide can be read directly or adapted to your own policies. PCW runs independently of this repository. The entry points in `pcw-source.json` support the aliases shown below.

## Releases

The four skills are versioned together, independently of PCW core. Choose a [tagged release](https://github.com/LindemannRock/pcw-skills/releases) to keep a stable copy. The main branch includes changes awaiting release. Each workflow also has its own content digest in the catalog.

Release Please prepares a changelog and version update for review. Merging the release pull request creates the GitHub release and tag. No npm package is published.

## How checks are chosen

These guides are project methods. Each links to external references and asks the reviewer to identify which requirements actually apply. A passing review covers only its recorded criteria and evidence.

- [Audit](specifications/audit/workflow.md#select-applicable-criteria) uses product risks and platform-specific checks. Area numbers belong to the project.
- [Documentation](specifications/documentation/workflow.md#select-applicable-criteria) checks user tasks against delivered behavior.
- [Localization](specifications/localization/workflow.md#select-applicable-criteria) checks locale resolution, rendering and meaning.
- [Release](specifications/release/workflow.md#select-applicable-criteria) checks the artifact and its distribution requirements.

| Guide | What the project supplies | What the selected workflow establishes |
| --- | --- | --- |
| [Audit](specifications/audit/) | Scope, lifecycle stage, record location and quality checks | Which findings have evidence, which fixes were approved and which were independently rechecked |
| [Documentation](specifications/documentation/) | Authoritative sources, pages and permitted edits | Which pages were checked against which source revision |
| [Localization](specifications/localization/) | Source messages, required languages, resource formats and reviewers | What passed structural checks and what received language review |
| [Release](specifications/release/) | Candidate, distribution channels, gates and publication authority | Readiness, authorization, publication and verification for each selected target |

Start with the project's existing records. If the stage or authority is unclear, ask before writing. A project can choose its own process. When claiming completion under a particular guide, meet its requirements and retain the evidence. A successful command alone cannot close an audit or authorize a release.

## Use the skills with an agent

Choose [pcw-audit](skills/pcw-audit/SKILL.md), [pcw-documentation](skills/pcw-documentation/SKILL.md), [pcw-localization](skills/pcw-localization/SKILL.md) or [pcw-release](skills/pcw-release/SKILL.md). Each works without PCW. The skills guide the agent through your project's rules. Each skill includes its workflow, standards, prompts and templates under `references/`. The PCW CLI is a separate installation.

To install just the audit skill for Codex and Claude Code, run this from your project directory.

```sh
npx skills add LindemannRock/pcw-skills --skill pcw-audit -a codex claude-code
```

To install all four, use `--skill '*'` instead. For a local installation, replace `LindemannRock/pcw-skills` with the path to your checkout. For a single agent, keep only that agent's name after `-a`. You can also copy the chosen skill folder into `.agents/skills/` for Codex or `.claude/skills/` for Claude Code.

Start a fresh session and ask “Audit this project. Don't change anything.” Check that the agent selects the audit skill before inspecting source. If it misses the skill, name it explicitly. Installation does not change your agent instructions or grant approval.

For work that spans several workflows, check which skills the agent actually used. If your team requires a particular method, identify its entry point in the project instructions and specify when to load it. A certificate can establish that reviewed inputs still match. The project decides what else is required for completion.

For connected certificate checks, set up PCW separately. Its optional `pcw` skill lives in the PCW repository. From the same project, install it by name.

```sh
npx skills add LindemannRock/pcw --skill pcw -a codex claude-code
```

## Starting an audit

Ask for a proposed area map before authorizing an audit. The agent traces entry points, shared contracts and downstream consumers, then reconciles the list of files against the proposed areas. Check the [area rules](specifications/audit/workflow.md#propose-the-first-area-map) and any disputed boundaries. Separate agents can propose different groupings. Save the agreed map in the project’s audit record so later sessions reuse the same IDs. An area ID alone provides no evidence of coverage.

## Workflow catalog

[`specifications/catalog.json`](specifications/catalog.json) gives each generic workflow a stable ID, version, entrypoint, adoption guide, and content digest. It is an installation-independent discovery record: every path is relative to this repository root, so a checkout can move without changing catalog coordinates.

`pcw-workflow-bundle-path-length-bytes-v1` computes SHA-256 over the domain prefix `proof-carrying-workflows.workflow-bundle\0v1\0` and the complete portable specification bundle rooted at the entrypoint directory. It includes every regular file recursively in UTF-8 path-byte order, including the README, entrypoint, adoption guide, terminology, standards, templates, prompts, and examples. The checkout check first removes regular `.DS_Store` files from the inventory and requires the remaining portable paths after exclusions to match the [bundle inventory](distribution-files.json). It does not skip arbitrary hidden files or symlinks. The bundle format excludes only package metadata at `package.json` and development tests under `test/**`; this is specification-currentness, not package-build identity. Each file contributes the decimal UTF-8 byte length and bytes of its repository-relative path, then the decimal raw-file byte length and bytes, with tokens NUL-delimited. Symbolic links, non-regular entries, and unsafe paths are rejected. The root catalog sits outside every workflow bundle, so digest updates have no self-reference, timestamp, or absolute-path dependency. Run `npm test` to validate the schema and reproduce every digest.

## Development

Edit the canonical files in `specifications/`. Run `node scripts/sync-skill-references.mjs` after changes, remove any obsolete generated files reported by the inventory test and run `npm test`. Keep the generated copies in Git so the installer can fetch a complete skill directory without running build scripts.

Extracted from PCW dca0b98. For the contract tests only, keep a matching [`pcw`](https://github.com/LindemannRock/pcw) checkout beside this repository with its workspace dependencies installed. Run `npm ci --ignore-scripts` here followed by `npm test`. A file change may require a new bundle digest. Review it before changing the catalog.

## Support

[Report a problem or request a skill improvement](https://github.com/LindemannRock/pcw-skills/issues/new/choose). Include the agent and skill version. See [Contributing](CONTRIBUTING.md) for setup and release checks. Send sensitive reports through [private reporting](SECURITY.md).
