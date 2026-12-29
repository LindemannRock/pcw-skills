# Authority and Scope

## Immutable external authority

Freeze authority before writer execution. The record names issuer capacity, immutable checkpoint, exact baseline, mode, release type, candidate/artifact intent, declared channels, channel applicability and lifecycle, owner-selected publication targets and explicit deferrals, operation scope, release profile digest, typed allowed and denied selectors, actions, required evidence, generated-output policy, exclusions, resources, and stop conditions.

Authority is external to the writer. An owner/system or main validator in a distinct pre-write capacity may issue it. The writer is separate and cannot self-authorize, self-validate, rewrite the authority section, or expand it retroactively. Any material expansion requires a new record, baseline, and checkpoint.

Authority records and canonical lifecycle/readiness records are denied to the writer. Proposed results belong in its handoff.

The positioning writer is a separate bounded role. It may write only its assigned
positioning record, may not edit or normalize the lifecycle/readiness record, and
may not validate or close readiness. Evidence research does not grant authority
to decide product promise, buyers, comparisons, commercial status, pricing,
renewals, editions, feature allocation, market position, or product voice; only
explicit owner decisions do.

## Release-owned write boundary

Ordinary release preparation may authorize only explicitly frozen release-owned metadata, manifests, noncanonical preparation checklists, and outputs produced by bounded generators. The authority and canonical lifecycle/readiness records remain denied. The authority must also deny product/runtime source, schema or migration behavior, documentation content, localization content, policy or support-floor decisions, shared infrastructure, product voice, and the owning records of other workflows.

Generated output is regenerated from authoritative source through declared tools. It is not hand-edited.

Repository write authority does not imply network access, staging, commit, tag, signing, push, publication, listing/catalog submission, deployment, promotion, installation into shared environments, or communication.

Release-generated automation and an authorized release-adjustment writer each
need their own pre-existing assignment and authority envelope. Generated paths
and manual transformations are separate boundaries. Authority for one bounded
metadata normalization does not authorize another field, path, source change,
integration, immutable reference, artifact build, or publication action.

Execution adapters provide observations and receipts but cannot grant authority.
Provider configuration, automation, and coordinators cannot select or defer a
publication target. Exact target selection and deferral require explicit owner
authority. Remote mutation additionally requires a separate immutable
publication authority envelope naming every selected target and destination.
Do not infer that an undeclared transition was authorized automation from its
message, author label, changed paths, or similarity to an expected release.

## Mode boundaries

Mode selection follows classification. Candidate intent, declared channels,
per-channel applicability, conditional lifecycle status, selected targets,
operation scope, target readiness, unselected obligations, and final states
remain independent. An applicable unselected channel retains its lifecycle and
future obligations, but blocks the selected operation only when adopter policy
declares it a dependency. Unknown or contradictory applicability stops before
mode-dependent work.

- Report-only readiness audit is read-only and cannot normalize discovered inconsistencies.
- Package, prerelease, and first-public preparation may use bounded release-owned write authority.
- Listing or metadata-only mode authorizes only exact owned metadata fields and paths. Product voice or policy decisions HOLD.
- Post-publication verification and issue reproduction are read-only unless a separate correction authority is issued. Reproduction uses isolated declared profiles.
- Adopter-defined modes must preserve every invariant and cannot turn publication into an implied side effect.

## Mandatory stop conditions

Stop for baseline drift, authority digest mismatch, scope expansion, product or runtime fixes, migration/schema behavior, documentation or localization correction, support-policy or dependency-floor change, new shared infrastructure, listing/product-voice decisions, truth conflicts, missing ownership, candidate mutation, broken evidence runner, unsafe environment, sensitive output risk, failed cleanup, or requested external action without its own capability.

Do not repair a stopped condition under convenient release metadata authority. Return the exact boundary to its owning workflow or request renewed authority.
