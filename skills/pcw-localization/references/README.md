# Localization Workflow

This package is a tool-independent lifecycle for evidence-backed localization. It supports bootstrap, review and repair, bounded authorized updates, change-triggered maintenance, and read-only coverage, drift, orphan, and checkpoint audits.

It is portable across languages, frameworks, repository layouts, resource formats, locale counts, and automation systems. Adopters declare source locale or locales, required and optional target locales, ownership domains, resource schemas, authority ordering, analyzer boundaries, and evidence.

The lifecycle keeps four things separate:

1. authoritative product messages, call sites, schemas, specifications, and locked policy decisions;
2. existing translations and peer products as witnesses or hypotheses;
3. automated structural facts; and
4. independent semantic review of language in context.

Start with [workflow.md](workflow.md), then complete [adopting-the-workflow.md](adopting-the-workflow.md). Stable definitions are in [terminology.md](terminology.md).

## Package map

| Path | Purpose |
|---|---|
| [workflow.md](workflow.md) | Complete lifecycle, modes, two-transition maintenance, evidence, and currentness |
| [adopting-the-workflow.md](adopting-the-workflow.md) | Maps portable concepts to an adopter's locales, resources, analyzers, and authority |
| [terminology.md](terminology.md) | Stable roles, inputs, candidate classes, locale states, and lifecycle states |
| [standards/authority-and-scope.md](standards/authority-and-scope.md) | Immutable authority, writer boundaries, modes, and expansion stops |
| [standards/truth-and-candidates.md](standards/truth-and-candidates.md) | Authority ordering, context, witnesses, candidate classification, and orphan proof |
| [standards/coverage-and-semantics.md](standards/coverage-and-semantics.md) | Locale coverage, structural facts, semantic claims, and analyzer limits |
| [standards/completion-and-invalidation.md](standards/completion-and-invalidation.md) | Binary snapshot-bound currentness and exact dependency invalidation |
| [standards/evidence-and-safety.md](standards/evidence-and-safety.md) | Bounded evidence, privacy, cleanup, and runner-failure rules |
| [templates/](templates/lifecycle-record.md) | Portable profile, inventories, matrices, ledgers, handoff, and revalidation records |
| [prompts/](prompts/README.md) | Session-boundary prompts for each mode and role |
| [examples/minimal-sanitized-example.md](examples/minimal-sanitized-example.md) | Fictional locale-only correction and source-trigger contrast |

## Core guarantees

- Locale coverage is declared, not fixed. Required, optional, intentionally excluded, unchecked, blocked, and partial states remain distinct.
- Existing translations, machine suggestions, glossaries without governing status, and peer products never become authority automatically.
- Every candidate is classified before editing. Drift, rejected-form, and orphan scans produce hypotheses rather than apply lists.
- Source paths, authority records, and canonical lifecycle records are denied to the localization writer.
- Authority is immutable once writing starts. It is external to writer execution and may be issued by an owner or system, including the main validator acting in a distinct pre-write authority capacity.
- A separate writer cannot self-authorize, self-validate, or expand its boundary retroactively.
- Automated checks establish only declared structural facts. Required independent semantic review may be performed by a qualified human or automated system.
- `localization-current: true` is binary and valid only for an exact result snapshot, source snapshot, locale/policy profile digest, analyzed boundary, and declared scope with no blockers or unchecked required scope.
- Kernel `accept` means only eligibility for independent localization revalidation.
- Publication, commit, release, deployment, and policy approval remain separately authorized.

## Maturity and distribution

This package is a specification, record set, prompts, example, and executable mapping tests. It is not a translator, linguistic oracle, repository adapter, command runner, publisher, or complete dynamic-call-site analyzer.

Authority and provenance are unauthenticated. Version-1 evidence and evaluation artifacts use unkeyed integrity and are not cryptographically linked. No standalone distribution claim, publication readiness, or product availability is declared.
