# Documentation Workflow

This package is a tool-independent workflow for creating, reviewing, updating, and maintaining product documentation from declared authoritative source. It is independent of programming language, application framework, repository layout, source host, and automation vendor.

The workflow supports four modes:

- review-only;
- authorized update;
- creation; and
- change-triggered maintenance.

It enforces one lifecycle:

1. A writer authority record freezes the source snapshot, documentation scope, mode, exclusions, and permitted write boundary before writer execution. An owner or system may issue it, including the main validator acting in a pre-write authority capacity.
2. Discovery inventories authoritative source and existing documentation without editing authoritative source.
3. A documentation writer edits only authorized documentation, metadata, and asset paths.
4. The writer returns an evidence-backed handoff without changing lifecycle disposition or self-certifying.
5. An independent main validator rechecks actual changes, evidence, coverage, and required independent semantic review.
6. Only the main validator may advance the documentation lifecycle state for the exact result snapshot.

Start with [workflow.md](workflow.md), then complete [adopting-the-workflow.md](adopting-the-workflow.md). Stable definitions are in [terminology.md](terminology.md).

## Package map

| Path | Purpose |
|---|---|
| [workflow.md](workflow.md) | End-to-end lifecycle, modes, evidence, revalidation, and current-status contract |
| [contract.json](contract.json) | Machine-readable modes, operations, roles, record templates, axes, and status vocabulary |
| [adopting-the-workflow.md](adopting-the-workflow.md) | Maps generic workflow concepts to a real documentation set |
| [terminology.md](terminology.md) | Stable role, record, axis, and status definitions |
| [standards/authority-and-scope.md](standards/authority-and-scope.md) | Authority, capability, mode, scope, and expansion rules |
| [standards/source-and-coverage.md](standards/source-and-coverage.md) | Source-first discovery, inventories, coverage, and deferral rules |
| [standards/completion-and-invalidation.md](standards/completion-and-invalidation.md) | Completion axes, lifecycle truth, claim dependencies, and invalidation |
| [standards/evidence-and-safety.md](standards/evidence-and-safety.md) | Automated/manual evidence, privacy, cleanup, and publication safety |
| [templates/](templates/lifecycle-record.md) | Portable inventories, maps, matrices, lifecycle records, and handoffs |
| [prompts/](prompts/README.md) | Session-boundary prompts for each mode and role |
| [examples/minimal-sanitized-example.md](examples/minimal-sanitized-example.md) | Small fictional end-to-end example with kernel mapping |

## Core guarantees

- Authoritative source may be code, schemas, interfaces, product specifications, configuration, UI definitions, or another explicitly declared truth source.
- Existing documentation and README files are witnesses. They never establish current product truth by themselves.
- Source discovery is read-only for authoritative source.
- A writer cannot edit source, expand authority, change canonical lifecycle disposition, or accept its own work.
- Initial creation or update authority may cover a bounded correction class and path set; routine in-bound gaps do not require one approval each.
- Accuracy, coverage, audience usefulness, navigation/media integrity, examples, and metadata coherence remain separate completion axes.
- Illustration status is separate and normally non-blocking. Broken shipped media is blocking.
- Automated checks cannot prove semantic accuracy, coverage classification, or audience usefulness.
- Authority is external to writer execution, not necessarily to the validator identity. Once writing starts it is immutable; material expansion requires a new authority record and checkpoint.
- `documentation-current: true` is valid only for an exact result snapshot after independent revalidation of every required axis with no open blocking gap.
- A kernel `accept` means only that the declared transition is eligible for independent documentation revalidation.
- Evidence-runner failure is not a failed documentation check and produces no evidence record.
- Publication, synchronization, deployment, staging, and commit remain separate authorities.

## Maturity and distribution

This package is a workflow specification with portable records, prompts, a sanitized example, and executable mapping tests. It is not a documentation generator, semantic judge, repository adapter, command runner, publishing system, or complete product integration.

No publication readiness, or distribution availability is declared.
