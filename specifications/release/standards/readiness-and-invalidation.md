# Readiness and Invalidation

## Binary, narrow readiness

`release-ready: true` is valid only for one exact compound candidate identity, release type, explicitly selected target set and destination scope, release-profile digest, artifact inventory, support/compatibility matrix, and evidence set with no open blocker or unchecked required scope. An unqualified success is rejected whenever more than one applicable channel exists or the wording could imply readiness beyond the validated target set.

A package-only, metadata-only, one-channel, one-platform, prerelease, or reproduction conclusion must say so. It never implies repository-wide, all-package, all-channel, all-environment, public, or production readiness.

The main validator alone writes the canonical readiness state after independent review. A qualified human or automated system may validate when its capability covers the declared evidence and semantic obligations. The writer, build, runner, and kernel do not close readiness.

The accepted readiness record is immutable. The validator remains non-writing for candidate, artifact, public metadata, listing, and preparation files during revalidation; it records readiness only after accepting the exact unchanged result. Any later candidate mutation invalidates that readiness and requires a new identity, snapshot, evidence set, and readiness record rather than an edit to history.

Record independent generic results for candidate or artifact validation,
preparation per applicable target, publication readiness per selected target,
operation readiness for the exact selected target set, lifecycle status for each
unselected applicable channel, and final publication result for each executed
target. A selected subset may become operation-ready while another applicable
channel remains pending only when adopter policy proves that channel is not a
dependency. Readiness grants no publication authority.

## Separate lifecycle states

Keep these fields independent:

- `release-ready`
- exact selected target set
- `publication-authorized`
- `published`
- `post-publication-verified`

Readiness never advances the other three. Publication authorization names exact operations, artifacts, versions, channels, destinations, credentials/capabilities, time boundary, and stop conditions. Publication evidence shows what happened. Post-publication verification compares retrieved state to exact candidate and artifact identities.

## Invalidation dependencies

Every claim records typed dependency selectors and non-path dependencies. Invalidate matched claims and readiness when any dependent item changes, including:

- source or candidate manifest;
- candidate head/tree/working state, commit membership/order/classification, release boundary, selected version strategy/adapter/component, mechanism configuration, explicit override, authoritative generated result, or applicable first-release annotation policy/result;
- version declaration, manifest, lock, resolution, or dependency floor;
- toolchain or build configuration;
- generated output, artifact bytes, inventory, or package-content policy;
- support promise or compatibility matrix;
- documentation or localization checkpoint claim;
- migration/schema history or behavior;
- security, license, secret, or signing policy;
- edition, feature, listing, or distribution metadata;
- required scenario, manual observation, external state, or evidence; or
- release-profile scope, channel, destination, or digest.

Across staged operations, reuse requires unchanged candidate bytes, dependency
resolution, artifact composition, target metadata, support promises, channel
policy, required environment, and prior evidence boundary. Invalidate and
revalidate only affected target evidence when one of those inputs changes.
Publication through one target alone does not invalidate unchanged candidate
evidence or satisfy another target.

Exact unaffected claims may carry only through a coherent complete transition. Mutable external state may require expiration or fresh observation even without a repository change.

Compatibility evidence is invalidated per row. Reconsider rows affected by runtime or host-platform constraints, dependency requirements or resolution, runtime syntax or version-sensitive APIs, extensions, bootstrap/registration, serialization/reflection/process behavior, filesystem/error semantics, database drivers, runner/smoke changes, or an accepted compatibility assumption. Do not invalidate every row for documentation-only, localization-only, metadata-only, style-only, or unrelated behavior changes.

For reuse after documentation, localization, or metadata-only changes, prove explicitly that runtime source, dependency requirements and resolution, runtime and host-platform constraints, required extensions, and compatibility tooling are unchanged. Retain the reused evidence identity and reason. Unchanged expensive rows are not rerun for ceremony.

## Durable lifecycle records

An adoption may designate ignored local lifecycle records as authoritative. Repository cleanliness cannot prove those records current. Reconcile the release-preparation record before every commit checkpoint; reconcile audit, documentation, and localization records only when their owning work was genuinely triggered or their candidate binding changed.

Before the owner commit checkpoint, bind the candidate's starting revision, exact authorized paths, candidate tree/content identity, canonical bounded binary delta digest, staged/unstaged/untracked state, owned and unrelated paths, target/version/release type, gates and reused evidence, applicable workflow statuses, and exactly one next action.

After the owner confirms the commit continuation, the coordinator automatically routes the operation to `main-release-validator` without another owner-managed session or prompt. On the immediate path, the validator discovers the candidate commit, parent, subject, tree identity, and paths; proves expected-parent, exact-path, tree, mode, byte, delta-digest, final-state, and non-mutation equivalence; reuses unchanged evidence; and records the verified binding in every applicable ignored record.

If current state advanced, the validator follows the persisted release execution
plan and [release-chain reconciliation](release-chain-reconciliation.md). It
locates the candidate, reconstructs and authorizes every later transition,
verifies integration/reference/artifact/publication identities when applicable,
and automatically advances every applicable durable record to the latest proven
state without rewriting the immutable readiness checkpoint. Records must not
remain awaiting commit, push, integration, or publication after later accepted
evidence proves completion.

The coordinator retains the returned handoff and records exactly one next action
or none but cannot manufacture or self-accept the proof. The owner is not asked
for discoverable identifiers, historical sessions, or a record list. A mismatch
causes proportional revalidation; an undeclared transition stops closed.

A no-change release binds current records to current HEAD without inventing a commit, unrestricted audit, documentation/localization work, or compatibility rerun.

Create or normalize the canonical readiness record and persist baseline,
candidate ownership, and all classification dimensions before positioning. If
positioning blocks, persist applicable component statuses, exact blocker, exact
positioning handoff, and exactly one next action before stopping all later
package, tooling, listing, validation, artifact, and publication work. Recovery
uses that record, the selected operation, per-channel applicability and lifecycle,
owner target-selection authority, completed target transitions, unselected
obligations, reused or invalidated evidence, assignment references, returned
handoffs, and fresh target observations. It preserves exactly one next action,
does not duplicate dispatch, and never infers that an unselected channel should
run. Chat history and owner-directed session routing are not authorities.

## Two-transition currentness

The owning `S0` to `S1` trigger invalidates exact release dependencies under its supplied authority/provenance. Any release-owned correction uses separate `S1`-bound authority for `S1` to `S2`. Final readiness at `S2` proves upstream truth unchanged during correction.

When no correction is needed, revalidate at `S1` or use a coherent empty `S1` to `S1` transition. Missing or unverified trigger authority/provenance yields stale, indeterminate, or partial status.

## Kernel boundary

Kernel `accept` means only that the declared transition is eligible for independent release revalidation. It does not mean release-ready, authentic provenance, artifact-current, publication-authorized, published, signed, tagged, pushed, deployed, promoted, or post-publication-verified.
