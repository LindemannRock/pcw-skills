# Adopting the Release Workflow

Complete the [adoption profile](templates/adoption-profile.md) before a run and bind adopter routing to [contract.json](contract.json). Adoption maps this workflow to a real product without making repository, provider, package, channel, environment, dependency, or tool assumptions.

## 1. Declare repositories and ownership

Map product source, release-owned metadata, manifests and locks, generated inputs, documentation, localization, migrations, public support promises, distribution metadata, listing content, workflow records, and lifecycle records. For nested or separate repositories, name each write and publication authority. A parent repository does not absorb independently owned content.

## 2. Declare release types, channels, and staged operations

Define report-only readiness audit, patch/minor/major package release, prerelease or release candidate, first-public distribution, metadata-only update, and post-publication verification or reproduction as applicable. Add adopter-defined types without weakening candidate identity, evidence, separation, or readiness invariants.

Channels and destinations are arbitrary adopter data. An adopter may declare no
external channel, one, two, or many; may distribute one artifact through several
channels or use target-specific artifacts and metadata; and may publish
simultaneously or in an adopter-declared staged order. Define candidate, testing,
restricted, public, long-term, or other channels without assuming a particular
service or channel pairing.

Classify independently: package/release intent, declared channels, applicability
per channel, lifecycle status only for applicable channels, the exact selected
target set for the current operation, governing operation scope, readiness per
selected target, durable obligations for unselected applicable channels, and
final operation/channel states. Applicability is `applicable`,
`not-applicable` with an exact source-backed reason, or
`unknown-or-contradictory`, which blocks classification. Never infer publication
status before applicability or treat missing publication evidence as proof that a
package is intended for the channel.

For an applicable pre-public product, preserve first-public positioning and
distribution preparation even when package tags, registry publication, or earlier
release history exist, and regardless of the immediate package intent. For a
positively non-channel package, use normal package scope, record channel status
and positioning/distribution preparation as not applicable with the exact reason,
and require only applicable package gates. Do not create positioning or
distribution-owned commercial, listing, media, buyer, comparison, or voice work.

The owner selects the exact target set and explicitly authorizes every deferral.
A generic release request authorizes neither a subset nor all declared channels,
does not establish order, and cannot turn an unselected applicable channel into
N/A or published. Record selected target IDs, unselected applicable channel IDs,
selection/deferral authority, dependencies and order, readiness requirements,
remaining obligations, and exactly one next action. An unselected applicable
channel blocks only when adopter policy declares it a dependency of a selected
target.

## 3. Declare version and truth policy

Record version syntax, compatibility meaning, prerelease rules, source-of-truth ordering, changelog and release-note ownership, manifest/lock relationships, migration/schema policy, edition or feature metadata, support promises, and conflict resolver. Existing public pages, listings, and earlier releases remain witnesses.

Explicitly select the version strategy, adapter identity/version, and component. Treat repository mechanism discovery as observation-only even when only one signal appears. Adopt the candidate-bound projected/authoritative resolution and API-consistency rules in [version resolution and API consistency](standards/version-resolution-and-api-consistency.md), including the official-behavior/narrow-boundary requirement and dirty-candidate HOLD.

## 4. Declare dependencies and supported environments

Map direct declared floors, resolved versions, transitive effective floors, optional and peer dependencies, platform/environment floors, channel constraints, security policy, and reproducible resolution requirements. Declare the compatibility matrix across runtime, operating environment, data/storage service, host platform or framework, architecture, and install channel.

Keep constraints/public claims, canonical quality-runtime gates, exact-candidate runtime rows, the supported host-platform/framework floor, database/backend portability, and manual/live evidence as separate layers. Map canonical/package runner byte-and-digest currentness and package-owned meaningful smoke without embedding the adopter's runner implementation in this generic package. Declare proportional row invalidators and the exact unchanged-input proof required for evidence reuse.

## 5. Declare builds, artifacts, and package contents

Define toolchain/build profile identity, deterministic-build expectations and allowed explanations, generated-output ownership, source-to-artifact derivation evidence, required artifact formats, byte-digest algorithm, allow/deny content rules, secret and private-file exclusions, and retention. A signing or attestation policy may be recorded; this package does not perform either action.

## 6. Map gates and dependent claims

For every release type and channel, declare required quality, test, dependency, security, license, secret, install, upgrade, migration, rollback, restore, downgrade, uninstall, data-retention, runtime, manual, documentation, localization, listing, and cleanup evidence. State which checks can be automated and which semantic or interaction judgments need independent qualified review.

## 7. Map authority and transitions

Identify who or what may freeze pre-write authority. It may be an owner/system or the same main validator that later revalidates, acting before delegation in a distinct capacity. The writer is separate and cannot expand the record.

For product-triggered preparation map:

- the owning workflow that supplies an authorized, provenance-backed `S0` to `S1` trigger; and
- a separate release-only authority anchored to `S1` for an optional `S1` to `S2` correction.

If no release-owned correction is needed, revalidate at `S1` or record a coherent empty `S1` to `S1` transition.

Map the established PCW coordinator as the one visible release lead, with provider-independent operation states, authority-envelope retention, one writable lease per target worktree, distinct writer/validator roles, exactly one next action, and durable recovery sources. Limit it to routing and coordination state; it cannot write, validate, independently accept results, decide readiness, authorize publication, publish, or manufacture proof. An already dispatched or running operation must be resumed or awaited, not duplicated.

Map the separate `positioning-writer` and its record when a channel and governing
scope require positioning. It may research and present evidence, examples,
options, and tradeoffs, but the owner alone decides product promise, buyers,
comparison products, commercial status, pricing, renewals, editions, feature
allocation, market position, and product voice. Require one exact decision at a
time, accept only explicit owner decisions, preserve accepted decisions until an
identified invalidation, and block on provisional, missing, stale, or
contradictory decisions. Provider or background research grants no approval
authority. The positioning writer cannot edit the lifecycle/readiness record,
validate itself, or close readiness.

Freeze and persist the canonical readiness record and classification before
evaluating positioning. A positioning blocker must persist all applicable
component statuses, the exact blocker, the returned positioning handoff, and
exactly one next action, then stop before package, tooling, listing, validation,
artifact, or publication work. On return or `Continue`, the coordinator reconstructs
state from canonical records, assignment references, returned handoffs, and fresh
repository observations; it does not ask the owner to route historical sessions.

Map the authoritative release, audit, documentation, and localization lifecycle records, including ignored records. Define their proportional pre-commit reconciliation rules, the repository adapter used for exact candidate identity, the owner continuation event, and the coordinator's automatic routing of final-commit discovery/equivalence and post-commit record binding to `main-release-validator`. The validator may record its verified result; the coordinator may only route and retain the returned handoff. Repository cleanliness is never a substitute for reading those records.

Before release execution, complete the
[release execution plan](templates/release-execution-plan.md). Declare the
mechanism or adapter, integration strategy and identity transformation,
publication mechanism, declared channels, selected targets, unselected
applicable obligations, target dependencies/order, target-specific actors,
adapters, artifacts and metadata, assignments, ordered transition types, generated paths,
allowed transformations, manual adjustment boundaries, approvals, branch/ref
relationships, immutable-reference policy, artifact identity, publication
evidence, per-transition checks, failure/cancellation/restart behavior, advanced
recovery, target-scoped completion conditions, and exactly one next action. Provider commands and automation identities
are evidence and assignment mechanisms, not authority.

Map immediate commit binding and advanced-state recovery to the same validator
operation. When current state advanced through the declared chain, the validator
locates the candidate, reconstructs only authorized selected-target transitions,
verifies each executed target's integration, artifact, and publication identities
independently, preserves unselected channel state and obligations, and reconciles durable records without
asking the owner for discoverable commits or historical sessions. Undeclared or
unauthorized transitions stop closed.

## 8. Keep outer capabilities separate

Release preparation does not authorize product fixes, policy changes, documentation or localization corrections, signing, tagging, pushing, publication, catalog submission, deployment, promotion, or communication. Map each separately.

## Adoption readiness checklist

- [ ] Repository/provider and ownership boundaries are explicit.
- [ ] Release types, candidates, channels, destinations, and version policy are declared.
- [ ] Version strategy/adapter/component selection is explicit; discovery cannot select authority; candidate-version and API-consistency invalidators are mapped.
- [ ] Package intent, declared channels, per-channel applicability/lifecycle, selected targets, governing scope, target readiness, unselected obligations, and final states are independent and evidence-backed.
- [ ] Owner selection/deferral authority, target dependencies/order, and target-specific artifacts/metadata are explicit; zero-channel adopters invent no channel.
- [ ] Unknown/contradictory applicability blocks with exactly one resolution action; non-channel N/A values include an exact reason.
- [ ] Applicable positioning uses a separate writer and explicit owner decisions without granting readiness authority.
- [ ] Positioning blockers persist before later work and are recoverable without chat history or duplicate dispatch.
- [ ] Truth ordering and conflict/HOLD handling are frozen.
- [ ] Direct, resolved, transitive, optional/peer, platform, and channel dependency constraints are distinct.
- [ ] Toolchain, build, artifact, package-content, digest, and derivation rules are explicit.
- [ ] Support/compatibility environments and lifecycle scenarios are finite and exact.
- [ ] Compatibility layers, canonical-runner currentness, meaningful smoke, per-row invalidation, and evidence reuse are explicit.
- [ ] Documentation, localization, security, policy, and product claims have owning workflows.
- [ ] Typed release-writer selectors deny product/runtime, documentation, localization, policy, authority, and lifecycle paths.
- [ ] Trigger and release-correction transitions have distinct authority records.
- [ ] Readiness, publication authorization, publication, and post-publication verification are separate.
- [ ] The established coordinator is the one visible lead; its routing-only boundary, one writable lease, independent validator, durable recovery, and exactly one next action are mapped.
- [ ] Ignored-record reconciliation, pre-commit candidate identity, automatic post-commit binding, and no-change behavior are mapped.
- [ ] A durable release execution plan separates every applicable release identity, transition assignment, authority, integration strategy, artifact, and publication relationship.
- [ ] Readiness success names its exact selected target set; publication through one target cannot satisfy another.
- [ ] Later staged operations preserve prior results and reuse only unchanged evidence under explicit fresh target selection.
- [ ] Immediate binding and advanced-state recovery share one validator path; undeclared transitions, retroactive approval, self-validation, and duplicate dispatch stop closed.
- [ ] Cleanup, privacy, no-network core evaluation, and broken-runner policy are explicit.
- [ ] Package license and standalone publication decisions remain owner-controlled.
