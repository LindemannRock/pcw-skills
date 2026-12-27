# Release Workflow

This package is a tool-independent lifecycle for evidence-backed release readiness. It supports report-only audits, package release preparation, prerelease candidates, first-public distribution preparation, listing or metadata-only updates, change-triggered maintenance, and post-publication verification or issue reproduction.

It is portable across repository providers, package formats, version policies, channels, environments, dependency models, build systems, and distribution services. Adopters declare those details in a release profile instead of inheriting hidden assumptions.

The workflow keeps publication decisions separate:

1. whether an exact repository transition stayed inside authority;
2. whether an exact immutable candidate satisfies a declared readiness profile;
3. whether artifacts were demonstrably derived from that candidate;
4. whether publication is authorized and occurred; and
5. whether the published result was independently verified.

An adopter may declare no external distribution channel, one channel, or many
independent channels. Each operation names the exact selected target set;
applicable channels left unselected retain their lifecycle state and durable
obligations for a later owner-started operation.

Start with [workflow.md](workflow.md), then complete [adopting-the-workflow.md](adopting-the-workflow.md). Stable definitions are in [terminology.md](terminology.md).

## Package map

| Path | Purpose |
|---|---|
| [contract.json](contract.json) | Structured modes, independent release classification, positioning authority, roles, coordination, compatibility layers, runner currentness, candidate/commit binding, durable records, evidence execution, lifecycle vocabulary, publication, accountability, and product boundaries |
| [workflow.md](workflow.md) | Complete lifecycle, modes, candidate gates, two-transition maintenance, and readiness |
| [adopting-the-workflow.md](adopting-the-workflow.md) | Maps portable concepts to an adopter's repositories, versions, channels, environments, and evidence |
| [terminology.md](terminology.md) | Stable candidate, authority, artifact, compatibility, and lifecycle terms |
| [standards/authority-and-scope.md](standards/authority-and-scope.md) | Immutable authority, release-owned boundaries, modes, and expansion stops |
| [standards/candidate-and-artifacts.md](standards/candidate-and-artifacts.md) | Exact candidate identity, build derivation, package contents, and artifact currentness |
| [standards/truth-dependencies-and-consistency.md](standards/truth-dependencies-and-consistency.md) | Truth reconciliation, dependency floors, and public-promise consistency |
| [standards/gates-and-compatibility.md](standards/gates-and-compatibility.md) | Candidate gates, environment matrices, lifecycle scenarios, and N/A policy |
| [standards/readiness-and-invalidation.md](standards/readiness-and-invalidation.md) | Binary narrow readiness, separate publication states, and dependency invalidation |
| [standards/version-resolution-and-api-consistency.md](standards/version-resolution-and-api-consistency.md) | Explicit strategy selection, candidate-bound projected/authoritative versions, API consistency, and proportional invalidation |
| [standards/release-chain-reconciliation.md](standards/release-chain-reconciliation.md) | Adopter-declared execution plans, ordered release identities, and advanced-state recovery |
| [standards/evidence-and-safety.md](standards/evidence-and-safety.md) | Bounded evidence, privacy, cleanup, and broken-runner handling |
| [templates/](templates/adoption-profile.md) | Portable profile, inventories, matrices, ledgers, handoffs, readiness, publication, and incident records |
| [prompts/](prompts/README.md) | Session-boundary prompts for modes, writer execution, and revalidation |
| [examples/minimal-sanitized-example.md](examples/minimal-sanitized-example.md) | Fictional candidate preparation with separate readiness and publication state |

## Core guarantees

- Readiness binds to an exact final release candidate assembled from an immutable pre-build source identity plus verified artifacts, release type, channel, profile digest, dependency state, build profile, support matrix, and evidence.
- Names, dates, mutable references, version strings, and labels do not identify a candidate by themselves.
- Existing public metadata and earlier releases are witnesses, not automatic truth. Unresolved conflicts HOLD.
- Version-strategy discovery is observation-only; adopter selection is explicit, projections and authoritative generated results remain distinct, and version/API-policy conflicts HOLD without automatic rewrites.
- Package intent, declared channels, per-channel applicability, conditional lifecycle status, selected targets, governing operation scope, target-scoped readiness, unselected-channel obligations, and final states are independent; applicability is proven before lifecycle status.
- Applicable pre-public products retain first-public positioning and distribution preparation, while positively non-channel packages use exact-reason N/A without invented channel work.
- A separate positioning writer may research options but only explicit owner decisions are accepted, and positioning cannot edit or validate readiness.
- Dependency floors are demonstrated and synchronized; newer availability alone is not a reason to raise them.
- Compatibility claims, canonical quality gates, exact-candidate runtime rows, host-platform floors, backend portability, and manual/live evidence remain separate; reuse and invalidation are per row.
- Canonical runner currentness is byte/digest based, while meaningful package smoke remains package-owned and is never overwritten merely for differing from a scaffold.
- Ignored lifecycle records may be authoritative; exact pre-commit candidate identity and automatic final-commit binding keep them current independently from Git cleanliness.
- The established PCW coordinator is the one visible release lead and maintains routing state, one next action, and durable recovery without duplicating dispatched/running operations or gaining writer, validation, acceptance, release-decision, or publication authority.
- After an owner commit checkpoint, the coordinator automatically routes final-commit verification and lifecycle binding to `main-release-validator`; only the validator may record the verified result.
- A persisted adopter/run execution plan governs every generated, adjusted, integrated, referenced, artifact, and publication transition. The candidate need not remain current state after authorized execution.
- Release orchestration consumes documentation, localization, product, security, and policy claims but cannot manufacture or close them.
- Authority is immutable and external to writer execution. A separate writer cannot self-authorize, self-validate, or expand authority retroactively.
- `release-ready: true` is binary only for the exact declared candidate, release type, selected target set, and operation scope. An unqualified success is invalid whenever it could imply readiness for another applicable channel.
- Kernel `accept` means only eligibility for independent release revalidation.
- Readiness never authorizes tagging, signing, pushing, publication, listing submission, deployment, promotion, or communication.

## Maturity and distribution

This package is a specification, record set, prompts, example, and executable mapping tests. It is not a build system, package manager, test harness, vulnerability scanner, signer, attestor, publisher, deployment system, catalog client, or semantic or product oracle.

External and dynamic environment claims hold only inside their declared evidence boundaries. Authority and provenance are unauthenticated. Version-1 evidence and evaluation artifacts use unkeyed integrity and are not cryptographically linked. No standalone distribution, publication readiness, or product availability claim is declared.
