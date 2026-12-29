# Release Workflow

This workflow governs release readiness without allowing a writer, build, scan, or passing check to certify its own output. Read [terminology.md](terminology.md) and every file under [standards/](standards/authority-and-scope.md), including [release-chain reconciliation](standards/release-chain-reconciliation.md), before starting.

## Select applicable criteria

Start with the project's adopted requirements and applicable platform obligations. For each surface, record the source, version and criterion ID where available, applicability and reason, expected behavior, evidence and recheck trigger. Distinguish required checks from proposed guidance. Report missing or conflicting requirements as unresolved and identify the decision needed. Explain exclusions. Never infer compliance from this workflow or a passing example.

Use the supported distribution channel and its current rules. Compare the candidate, built artifact and installed result. Verify the lowest supported dependency resolution, upgrade path and recovery plan where applicable. Check artifact integrity and archival evidence against [NIST SSDF 1.1 PS.2 and PS.3](https://csrc.nist.gov/pubs/sp/800/218/final) where adopted. For a declared [SLSA 1.2 Build level](https://slsa.dev/spec/v1.2/build-requirements), verify its specific requirements including provenance for the exact artifact. A digest alone cannot establish a build level. Recheck on rebuild, dependency, channel or policy changes. Keep readiness, publication permission and observed distribution separate.

## 1. Invariants

1. Every run has immutable pre-write authority, an exact baseline, one declared mode, finite release scope, typed selectors, explicit exclusions, evidence requirements, and stop conditions.
2. Authority is external to writer execution. An owner/system or main validator in a distinct pre-write capacity may issue it; the separate writer cannot self-authorize, self-validate, or expand it retroactively.
3. Readiness identifies an exact final release candidate assembled from an immutable pre-build source identity and verified artifacts; branch names, dates, mutable tags, semantic version strings, labels, and `latest` do not identify it alone.
4. Public metadata and previous releases are witnesses. Truth conflicts HOLD.
5. Release-owned correction is separate from product/runtime, documentation, localization, policy, migration behavior, support-floor, and shared-infrastructure work.
6. Repository transition acceptance and artifact verification are separate.
7. Evidence is result-bound, capability-bounded, privacy-safe, and distinct from runner health.
8. Independent validation may be performed by a qualified human or automated system. Automated evidence cannot exceed its declared semantic or dynamic boundary.
9. `release-ready: true` is binary for an exact candidate, release type, owner-selected target set, and operation scope; an unqualified all-channel claim is invalid.
10. Readiness, publication authorization, publication, and post-publication verification are separate states.
11. Kernel acceptance means eligibility for independent release revalidation only.
12. Network, tagging, signing, pushing, publication, catalog submission, deployment, promotion, and communication require separate authority.
13. The one visible release lead is the established PCW coordinator. It owns routing and durable coordination state only, without gaining writer, validator, acceptance, release-decision, or publication authority.
14. At most one writable lease owns a target worktree; writer and validator remain independent.
15. Ignored lifecycle records may be authoritative, and Git cleanliness never proves them current.
16. Pre-commit candidate identity and final-commit binding are separate, exact, and recoverable without chat history.
17. Candidate intent, declared channels, channel applicability, applicable-channel lifecycle, selected targets, operation scope, target readiness, unselected obligations, and final states are independent facts.
18. Applicability precedes publication status; absence of publication evidence alone proves neither applicability nor channel intent.
19. Positioning decisions belong to the owner and are written by a separate positioning writer that cannot edit or validate release readiness.
20. Every release-generated, adjusted, integrated, referenced, artifact, and publication transition must match a persisted adopter/run execution plan and prior authority.
21. Advanced recovery locates the accepted candidate inside the declared release chain; it does not assume current repository state is the candidate or accept undeclared intervening work.

### Coordination and recovery

The established PCW coordinator is the one visible lead. It routes operations through the same provider-independent authority-envelope, operation-state, writable-lease, independent-validation, durable-store, and one-next-action model already used by PCW; it does not create a second coordinator or tracker. Its authority is limited to routing, authority envelopes, assignment state, writable-lease state, returned handoffs, recovery, and exactly one next action.

The coordinator cannot write the candidate, validate readiness, accept its own work, independently accept a returned result, authorize publication, publish, make the release decision, or manufacture proof. `main-release-validator` remains the separate readiness and revalidation authority.

If an operation is `DISPATCHED` or `RUNNING`, bind its durable assignment and await its handoff rather than duplicating it. Recovery reconstructs the next action from the release lifecycle record, suite-store claims when adopted, fresh target observations, and returned handoffs. Conversation or provider-session history is never required.

The coordinator routes `prepare-positioning` when classification requires it. On
return, it rereads exact repository and positioning state and alone reconciles the
canonical lifecycle/readiness record. The owner is not asked to route between
historical sessions.

### Role and authority matrix

| Role | Owns | Must not do |
|---|---|---|
| Coordinator | Visible routing, assignments, leases, returned handoffs, recovery, readiness-record reconciliation, one next action | Invent positioning, write product/candidate changes, validate or approve readiness, commit, authorize publication, or publish |
| Owner | Explicit target selection and deferral, product-positioning and channel-policy decisions; separately granted commit or publication authority | Transfer a target, commercial, or product decision implicitly through silence, configuration, a draft, or a research result |
| Positioning writer | Evidence, options, tradeoffs, and the positioning record | Edit lifecycle/readiness, accept unapproved decisions, create package/listing work, self-validate, or close readiness |
| Release-preparation writer | Exact authorized package/tooling/metadata preparation | Expand scope, edit canonical readiness, validate its own work, commit, or publish |
| Main release validator | Independent candidate, gate, component-status, readiness, and post-commit binding decisions | Repair candidate/preparation output in the validation session or validate its own writing |
| Publication authority / publisher per target | Separately authorized exact target, destination, and publication execution | Infer authority from readiness, select or defer targets, or rewrite readiness history |

## 2. Select a mode

Choose exactly one:

- report-only readiness audit;
- package release preparation with an adopter-declared patch, minor, major, or equivalent intent;
- prerelease or release-candidate preparation;
- first-public distribution preparation;
- listing or distribution-metadata-only update;
- post-publication verification or issue reproduction; or
- an adopter-defined release type that preserves every invariant.

Report-only and post-publication reproduction are read-only unless a separate writer authority is issued. Metadata-only mode does not authorize runtime, package, documentation, localization, policy, or product-voice changes.

## 3. Classify, persist, and evaluate positioning

Read candidate, repository, lifecycle, and distribution evidence. Determine and
record separately:

- candidate/package/artifact intent;
- every adopter-declared channel;
- applicability per channel: `applicable`, `not-applicable` with an exact
  source-backed reason, or `unknown-or-contradictory`;
- lifecycle status only for each proven applicable channel;
- exact owner-selected publication targets and explicit deferrals;
- governing operation scope and target dependencies;
- readiness requirements per selected target; and
- durable obligations for every applicable but unselected channel.

Do not infer applicability from absent publication evidence or transfer one
channel's evidence to another. A generic release request does not authorize the
coordinator to choose a target subset, order, deferral, or all-channel operation.
An applicable unselected channel retains its current lifecycle and future
positioning, metadata, artifact, validation, or submission obligations. It blocks
the selected operation only when adopter policy declares it a dependency. Unknown
or contradictory applicability blocks without a guessed classification.

Create or normalize the [lifecycle/readiness record](templates/lifecycle-readiness-record.md), then freeze and persist:

- authority ID, issuer capacity, immutable checkpoint, baseline snapshot, expected repository state, and mode;
- release type, candidate/version intent, declared channels, selected targets, unselected applicable channels, destinations, finite operation scope, and release-profile digest;
- release-owned allowed and denied typed path selectors, actions, and generated-output boundaries;
- dependency, toolchain/build, artifact, package-content, support, compatibility, docs/localization, distribution, and evidence requirements;
- blockers, exclusions, unrelated work, resources, cleanup, and stop conditions; and
- separate product, documentation, localization, policy, signing, publication, deployment, and communication authorities.

If truth ownership, version policy, channel rules, support promises, or artifact derivation cannot be resolved, HOLD before writing.

When positioning applies, route [prepare-positioning.md](prompts/prepare-positioning.md)
to the separate positioning writer using
[distribution-positioning-record.md](templates/distribution-positioning-record.md).
It may research evidence, options, examples, and tradeoffs, but only explicit
owner decisions establish product promise, buyers, comparisons, commercial
status, pricing, renewal, editions, feature allocation, market position, or
voice. Ask for one exact decision at a time and preserve accepted decisions until
an identified invalidation. Provider and background work grant no approval.

If positioning is provisional, missing, stale, or contradictory, persist all
applicable component statuses, the exact blocker, exact positioning handoff, and
exactly one next action. Stop before tracked package, tooling, listing,
validation, artifact, or publication work. The positioning writer never edits the
lifecycle/readiness record or validates itself.

## 4. Inventory candidate truth

Before reconciling other version witnesses, resolve the candidate version through the adopter-selected strategy under [version resolution and API consistency](standards/version-resolution-and-api-consistency.md). Bind the complete local commit range and mechanism inputs. HOLD on absent/ambiguous selection, relevant uncommitted change without version intent, missing official-mechanism evidence, or a conflict between the resolved release version and an applicable first-release annotation.

Use the [candidate/source manifest](templates/candidate-source-manifest.tsv) and [consistency matrix](templates/changelog-version-support-consistency-matrix.tsv). Inventory and reconcile:

- source and result snapshots;
- version declarations, manifests, and lock or resolution state;
- selected version-strategy/adapter/component, projected or authoritative result, and first-release annotation consistency;
- dependency floors and environment constraints;
- changelog, release notes, public support promises, and migration/schema history;
- documentation and localization readiness checkpoints;
- edition or feature metadata;
- listing and distribution metadata; and
- package-content policy and expected entry declarations.

Record conflicts as HOLD. Do not select whichever witness is convenient.

## 5. Establish dependency compatibility

Complete the [dependency/effective-floor ledger](templates/dependency-effective-floor-ledger.tsv). Keep direct declared floors, resolved versions, transitive effective floors, optional or peer relationships, environment/platform floors, and channel constraints distinct.

A newer available version is not evidence for raising a minimum. A floor change requires demonstrated API, behavior, or security need, owning policy authority, compatible resolution evidence where applicable, and synchronization of every public promise. Historical insecure dependencies may appear only in explicitly isolated reproduction profiles, never ordinary readiness.

## 6. Apply change-triggered preparation correctly

For preparation triggered by product, dependency, documentation, localization, or policy work, use two separately authorized transitions:

1. Acquire the complete owning `S0` to `S1` trigger with supplied authority and provenance. Consume it read-only and invalidate exact release dependencies. Release does not invent, authorize, or rewrite it.
2. If release-owned correction is needed, issue a new release-only authority anchored exactly to `S1`. It permits only frozen release-owned metadata, manifests, checklists, and bounded generated outputs, while denying product/runtime, documentation, localization, policy, shared infrastructure, and owning lifecycle paths.
3. Evaluate the writer's `S1` to `S2` transition and prove upstream truth remained unchanged during it.
4. Freeze and validate the candidate at `S2`.

If no correction is needed, revalidate at `S1`. A tool requiring a transition may use a coherent empty `S1` to `S1` manifest; never invent a change. Missing or unverified trigger authority/provenance produces stale, indeterminate, or partial status, not acceptance.

## 7. Delegate a bounded release writer

The authority issuer freezes [authorized-release-writer-handoff.md](templates/authorized-release-writer-handoff.md) before the separate writer starts. The writer:

1. reconfirms the exact baseline and immutable authority digest;
2. preserves unrelated work;
3. edits only frozen release-owned metadata, manifests, and noncanonical preparation checklists, never the authority or canonical lifecycle/readiness record;
4. generates artifacts only through authorized bounded tools and never hand-edits generated output;
5. stops for runtime/product fixes, migration behavior, docs/localization corrections, policy/support-floor changes, shared infrastructure, listing/product voice, conflicting truth, or scope expansion;
6. runs bounded checks and records exact outcomes without self-certifying readiness;
7. cleans every owned process, file, container, browser profile, cache, and temporary resource; and
8. returns the actual transition and evidence to the main validator.

The writer does not stage, commit, tag, sign, push, publish, submit, deploy, promote, or communicate without separate authority.

## 8. Build and bind artifacts

Use the [build/artifact inventory](templates/build-artifact-package-content-inventory.tsv) and [package-content entry inventory](templates/package-content-entry-inventory.tsv). Freeze the candidate source identity before building. Record toolchain/build profile, dependency resolution digest, complete source inputs, deterministic expectation, environment, commands or plan identity, artifact paths or logical IDs, byte sizes, byte digests, every packaged entry, and complete package-content allow/deny results.

After building, recapture candidate inputs. Artifact currentness requires proof that every artifact derives from the exact frozen candidate source identity and that those inputs did not mutate before post-build verification. Only then assemble the [final release candidate envelope](templates/release-candidate-envelope.md) from one-way digests of the complete artifact inventory, package-content results, compatibility/scenario results, and post-build evidence. The canonical preimage excludes its own derived identifier and all later lifecycle, revalidation, publication, and post-publication records. Explain permitted non-determinism precisely; do not label unexplained variation acceptable.

Repository transition acceptance does not prove artifact derivation. Version-1 workflow, evidence, and evaluation artifacts are unauthenticated, use unkeyed integrity, and are not cryptographically linked unless an adopter supplies authenticated provenance outside this package. This package records signing policy but does not sign.

## 9. Run candidate gates

Apply [gates-and-compatibility.md](standards/gates-and-compatibility.md) and record results in the provided matrices. As declared for the release type/channel, cover:

- clean or explicitly declared repository state;
- deterministic build or exact explained non-determinism;
- generated assets from source and exact package allow/deny contents;
- artifact checksums and source derivation;
- version, changelog, release-note, manifest, lock, and support-promise coherence;
- dependency, security, license, and secret checks;
- quality and test gates;
- compatibility environments and architectures;
- fresh install, upgrade, migration, rollback, restore, downgrade, uninstall, and data retention;
- representative runtime and manual interaction scenarios;
- documentation and localization readiness bound to the candidate;
- distribution and listing requirements; and
- cleanup on success, failure, and interruption.

N/A and deferred rows require a concrete reason, owner, revisit trigger, and declared blocking policy. They are never shortcuts around a failed required gate.

## 10. Validate compatibility honestly

Complete the [support/compatibility matrix](templates/support-compatibility-matrix.tsv) and [lifecycle scenario matrix](templates/lifecycle-scenario-matrix.tsv). Record exact runtime, operating environment, data/storage service, host platform or framework, architecture, install channel, dependency inputs, fixture/state, actions, expected result, actual outcome, evidence, and cleanup.

One successful current-environment smoke proves only that row. It does not prove the minimum floor, upgrade, rollback, restore, downgrade, uninstall, another architecture, or all supported variants.

Keep package constraints/public claims, canonical quality-runtime gates, exact-candidate runtime rows, the supported host-platform/framework floor, database/backend portability, and manual/live evidence as separate layers. Final runtime rows use fresh resolution/install, verify the actual requested runtime, bootstrap the package and host, execute meaningful package-specific smoke, and clean exactly owned state.

Compare the adoption's canonical runner and package runner by bytes and digest before required execution. Synchronization requires writable authority. A package-specific smoke is not a generic runner copy: a differing valid smoke is preserved, and a missing meaningful smoke blocks install-mode release validation.

Reuse prior rows only after recording unchanged runtime source, dependency requirements and resolution, runtime/host constraints, required extensions, and compatibility tooling. Reopen only affected rows. Do not multiply runtime, host-platform, and database dimensions without demonstrated coupling.

## 11. Consume dependent workflow claims

Use [readiness dependency ledger](templates/readiness-dependency-ledger.tsv) for product, security, policy, migration, documentation, localization, listing, and other claims. Record owner, exact snapshot/profile/scope, dependency selectors, evidence, freshness, and blocking effect.

Release orchestration may consume verified claims. It cannot manufacture them, repair their source, close them, widen them, or turn an unchecked axis into readiness. A narrow docs or localization claim remains narrow.

## 12. Map repository transitions to the kernel

An ordinary release-owned correction evaluates exact baseline/result endpoints, a complete change set, typed allowed and denied selectors, permitted actions, result-bound required evidence, and baseline dependency claims.

For change-triggered work, evaluate two records:

- `S0` to `S1`: owning trigger with supplied authority/provenance; release claims consume it for exact invalidation.
- `S1` to `S2`: new `S1`-bound release-only authorization denying product/runtime, documentation, localization, policy, and other owning paths.

Never evaluate `S0` to `S2` under release-only authority. Exact dependency matches invalidate changed release metadata claims; coherent unaffected compatibility claims may carry.

Kernel `accept` means only `eligible-for-independent-release-revalidation: true`. It does not establish release readiness, authority or provenance authenticity, artifact derivation, publication authorization, signing, tagging, pushing, deployment, promotion, or product correctness.

## 13. Independently revalidate readiness

The main validator uses [revalidation/readiness report](templates/revalidation-readiness-report.md) and independently verifies:

- all independent classification dimensions and their exact evidence;
- explicit owner authority for the exact selected target set and every deferral;
- declared target dependencies, target-specific requirements, and preserved unselected obligations;
- explicit owner-decision provenance and positioning-writer separation when positioning applies;
- immutable authority and complete ordinary transition, or both trigger and correction transitions;
- exact candidate identity and source manifest;
- truth, version, dependency, support, migration, documentation, localization, edition/feature, listing, and package-content consistency;
- build/toolchain identity, artifact derivation, post-build candidate stability, byte digests, and allowed non-determinism;
- every required quality, security, compatibility, lifecycle, runtime, manual, distribution, and cleanup row;
- independent semantic or interaction evidence from a qualified human or automated system within its capability;
- N/A, deferred, HOLD, partial, stale, unchecked, and excluded scope;
- privacy and cleanup; and
- upstream truth unchanged during `S1` to `S2`.

Before an owner commit checkpoint, the lead also reconciles every applicable lifecycle record and freezes the pre-commit candidate identity required by [candidate-and-artifacts.md](standards/candidate-and-artifacts.md). The release-preparation record is always reconciled; audit, documentation, and localization records are touched only when their owning state or binding was genuinely triggered.

The validator does not repair rejected output in the same revalidation session. It returns an exact new authority boundary.

## 14. Advance binary lifecycle state

Only independent validation may record:

```text
candidate-or-artifact-validation: yes
target-preparation: TARGET_ID=yes
target-publication-readiness: TARGET_ID=yes
operation-ready: true
selected-targets: EXACT_TARGET_SET
unselected-applicable-channels: EXACT_CHANNEL_SET_OR_NONE
release-ready: true -- EXACT_SELECTED_TARGET_SET_ONLY
candidate-identity: EXACT_COMPOUND_IDENTITY
release-type: EXACT_TYPE
scope: EXACT_SCOPE
release-profile-digest: EXACT_DIGEST
artifact-inventory-digest: EXACT_DIGEST
open-blockers: none
unchecked-required-scope: none
publication-authorized-at-readiness: false
published-at-readiness: false
post-publication-verified-at-readiness: false
```

Otherwise record `release-ready: false` with exact target-specific blockers and
partial or unchecked scope. These publication fields are immutable observations
at the readiness checkpoint. Readiness does not advance any later publication
state. An applicable unselected channel remains pending unless already published;
it is neither N/A nor satisfied by another target. A later operation selecting it
requires fresh owner selection and proportionate evidence revalidation.

### Owner commit checkpoint and durable binding

When tracked candidate changes require an owner commit, record exactly one next action: the owner commit checkpoint. Before any later release execution, persist the immutable [release execution plan](templates/release-execution-plan.md) required by [release-chain reconciliation](standards/release-chain-reconciliation.md).

After the owner reports the configured continuation event, the coordinator automatically routes `verify-and-bind-post-commit` to `main-release-validator` under the retained authority envelope, without another owner-managed session or prompt. If the candidate commit is still current state, the validator uses the simple path: discover the final commit, parent, subject, tree identity, and changed paths; verify parent, exact path set, tree, mode, bytes, canonical bounded delta equivalence, tracked cleanliness, and non-mutation; reuse unchanged evidence; record the verified binding in all applicable lifecycle/readiness records; and return its handoff.

If repository or publication state has advanced, the same operation reloads durable state, observes repository references, artifacts, and publication evidence, locates the accepted candidate without assuming it is current state, proves its exact candidate relationship, reconstructs only authorized selected-target transitions, and matches each one to the persisted plan, target, assignment, authority envelope, approvals, and expected identity relationships. It verifies every executed target independently, preserves unselected channel state and obligations, reuses or revalidates evidence proportionally, and reconciles every applicable durable record. An undeclared target or transition, unexpected candidate change, identity mismatch, or missing authority stops closed.

The coordinator records the validator's returned result and exactly one next action or none; it does not manufacture or self-accept the proof. An already dispatched, running, or accepted operation is not dispatched again.

Do not ask the owner for a discoverable commit identifier, historical session, or record list. Any mismatch reopens only affected evidence and workflow dependencies. For a no-change release, reconcile the release record and bind it to current state without inventing a commit, audit, documentation/localization work, or matrix rerun.

## 15. Publication and post-publication states

Tagging, signing, pushing, publishing, catalog submission, deployment, promotion, and communication require separately scoped capabilities for every exact selected target and destination. Simultaneous execution requires readiness and publication authority for all selected targets. Record authorization and each target result in a separate [publication authorization/result record](templates/publication-authorization-result-record.md), which references the immutable readiness record, release execution plan, reconciled integration identity, and final candidate one-way. Reject undeclared or unselected targets. The readiness checkpoint retains only immutable at-readiness values and is never rewritten to imply a later action occurred. Current coordination and lifecycle state may append verified per-target results while retaining applicable unselected obligations.

After publication, use a [post-publication verification/incident record](templates/post-publication-verification-incident-record.md), which references the immutable readiness and publication records one-way, to verify destination identity, retrieved artifact byte digests, metadata, install or access scenario, propagation boundary, and discrepancies. Issue reproduction uses an isolated declared profile and does not weaken normal readiness policy.

## 16. Invalidate and maintain

Invalidate matched claims and readiness whenever a dependent source, manifest/lock, dependency, toolchain/build configuration, artifact, package-content rule, support promise, docs/localization claim, migration/schema fact, security/license policy, listing metadata, required scenario, or evidence changes.

Reopen only exact matched rows and dependent seams. Missing provenance, incomplete manifests, profile mismatch, candidate mutation, or unverifiable external state yields stale, indeterminate, partial, or HOLD status rather than assumed readiness.

## 17. Partial and stopped work

At an authority, truth, access, evidence, environment, privacy, safety, or resource boundary, stop safely. Record completed rows, unchecked scope, HOLD items, deferred or N/A reasons, owned cleanup, and exact next authority or evidence. Keep `release-ready: false` unless the claim was explicitly narrowed before the run and every requirement inside that narrower scope passed.
