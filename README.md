# Optional PCW workflows

Choose a guide when it fits your project. Each guide can be read directly or adapted to your own policies. PCW runs independently of this repository. The entry points in `pcw-source.json` support the aliases shown below.

| Guide | What the project supplies | What the selected workflow establishes |
| --- | --- | --- |
| [Audit](specifications/audit/) | Scope, lifecycle stage, record location and quality checks | Which findings have evidence, which fixes were approved and which were independently rechecked |
| [Documentation](specifications/documentation/) | Authoritative sources, pages and permitted edits | Which pages were checked against which source revision |
| [Localization](specifications/localization/) | Source messages, required languages, resource formats and reviewers | What passed structural checks and what received language review |
| [Release](specifications/release/) | Candidate, distribution channels, gates and publication authority | Readiness, authorization, publication and verification for each selected target |

Start with the project's existing records. If the stage or authority is unclear, ask before writing. A project can choose its own process. When claiming completion under a particular guide, meet its requirements and retain the evidence. A successful command alone cannot close an audit or authorize a release.

## Workflow catalog

[`specifications/catalog.json`](specifications/catalog.json) gives each generic workflow a stable ID, version, entrypoint, adoption guide, and content digest. It is an installation-independent discovery record: every path is relative to this repository root, so a checkout can move without changing catalog coordinates.

`pcw-workflow-bundle-path-length-bytes-v1` computes SHA-256 over the domain prefix `proof-carrying-workflows.workflow-bundle\0v1\0` and the complete portable specification bundle rooted at the entrypoint directory. It includes every regular file recursively in UTF-8 path-byte order, including the README, entrypoint, adoption guide, terminology, standards, templates, prompts, and examples. The checkout check first removes regular `.DS_Store` files from the inventory and requires the remaining portable paths after exclusions to match the [bundle inventory](distribution-files.json). It does not skip arbitrary hidden files or symlinks. The bundle format excludes only package metadata at `package.json` and development tests under `test/**`; this is specification-currentness, not package-build identity. Each file contributes the decimal UTF-8 byte length and bytes of its repository-relative path, then the decimal raw-file byte length and bytes, with tokens NUL-delimited. Symbolic links, non-regular entries, and unsafe paths are rejected. The root catalog sits outside every workflow bundle, so digest updates have no self-reference, timestamp, or absolute-path dependency. Run `npm test` to validate the schema and reproduce every digest.

## Development

Extracted from PCW dca0b98. For the contract tests only, keep a matching proof-carrying-workflows checkout beside this repository with its workspace dependencies installed. Run `npm ci --ignore-scripts` here followed by `npm test`. A file change may require a new bundle digest. Review it before changing the catalog.
