# Release Lifecycle and Readiness Record

## Applicable criteria

| Surface and ID | Source, version and criterion | Required, proposed, excluded or unresolved and why | Expected behavior | Evidence and result | Recheck trigger |
|---|---|---|---|---|---|

## Release coordination

- Visible PCW coordinator:
- Coordinator routing-only boundary confirmed:
- Independent main release validator:
- Provider capabilities and execution mode:
- Active operation/state/assignment:
- Writable lease and owner:
- Returned handoffs and blockers:
- Durable recovery observations:
- Exactly one next action:

### Positioning operation

- Applicability and requirement:
- Assignment reference and operation state:
- Positioning record identity/digest:
- Returned handoff:
- Exact blocker:
- Duplicate dispatch excluded:

## Frozen run

- Record ID:
- Record digest and immutable checkpoint:
- Mode:
- Authority ID and digest:
- Authority issuer capacity:
- Authority checkpoint:
- Baseline snapshot:
- Expected repository state:
- Release profile ID/digest:
- Release type:
- Candidate/version intent:
- Selected version strategy/adapter/component and selection digest:
- Release boundary/current version and complete commit-range digest:
- Resolution status/version: projected / authoritative / HOLD
- Mechanism config/manifest/override/evidence digests:
- First-release annotation consistency result/digest:
- Version-resolution and annotation invalidation dependencies:
- Package/release intent:
- Governing release scope:
- Owner target-selection/deferral authority ID/digest:
- Allowed selectors/actions:
- Denied selectors/actions:
- Required evidence IDs:
- Separate authorities explicitly not granted:
- Preserved unrelated work:
- Stop conditions:

## Distribution channels and staged operation

| Channel ID | Applicability and evidence/reason | Lifecycle status when applicable | Selected now | Dependency/order | Current obligation | Final reconciled state |
|---|---|---|---|---|---|---|
| | | | yes / no | | | |

- Exact selected target IDs:
- Unselected applicable channel IDs:
- Target-specific artifacts and metadata:
- Required readiness and publication authority per selected target:
- Durable remaining obligations:

## Trigger and correction chain

- Owning `S0` snapshot:
- Supplied `S0` to `S1` authorization record ID/digest:
- Supplied `S0` to `S1` repository/evaluation artifact ID/digest:
- Supplied `S0` to `S1` complete change-set artifact ID/digest:
- Supplied `S0` to `S1` provenance record ID/digest and verification status:
- `S1` snapshot:
- Invalidated release dependencies:
- Release correction required:
- New `S1`-bound release authorization record ID/digest:
- `S1` to `S2` repository/evaluation artifact ID/digest:
- `S1` to `S2` complete change-set artifact ID/digest:
- `S2` snapshot or coherent `S1` revalidation:
- Upstream truth unchanged during `S1` to `S2` evidence:

## Candidate identities

- Frozen candidate source identity:
- Exact source/result snapshot:
- Release profile digest:
- Dependency resolution/lock digest:
- Toolchain/build profile digest:
- Candidate/source manifest digest:
- Package-content policy digest:
- Support/compatibility requirement-profile digest:
- Required input claim-set digest/references:

## Final envelope components

- Artifact inventory digest:
- Package-content entry inventory and result digest:
- Completed support/compatibility result-matrix digest:
- Completed lifecycle-scenario result-matrix digest:
- Evidence-set digest/references:
- Authenticated provenance, if externally supplied:
- Final release candidate identity assembled after build:

## Compatibility evidence

- Constraint and public-claim inspection:
- Canonical quality-runtime gates:
- Exact-candidate runtime rows:
- Separate supported host-platform/framework floor:
- Database/backend portability when applicable:
- Manual/live evidence when applicable:
- Per-row invalidation and reuse decisions:
- Canonical-runner currentness:
- Meaningful package-specific smoke:

## Durable record reconciliation

- Release-preparation record reconciled:
- Audit record reconciled or not triggered:
- Documentation record reconciled or not triggered:
- Localization record reconciled or not triggered:
- Git-clean state checked independently from ignored-record currentness:

## Release execution plan

- Plan ID/version/digest:
- Previous publication boundary:
- Complete intended release range:
- Accepted preparation candidate and owner carrier:
- Mechanism/adapter, integration, and publication policy:
- Declared channels, selected targets, and target dependencies/order:
- Target-specific actors/adapters, artifacts, metadata, and evidence:
- Unselected applicable obligations and completion conditions:
- Ordered transition types and assignments:
- Generated paths and allowed transformations:
- Required authority envelopes and owner approvals:
- Expected repository/reference/artifact/publication relationships:
- Failure/cancellation/restart/recovery behavior:
- Exactly one next action:

## Candidate-to-commit binding

- Starting revision and exact authorized paths:
- Candidate tree/content identity:
- Canonical bounded binary delta digest:
- Staged/unstaged/untracked and owned/unrelated paths:
- Pre-commit evidence/status binding:
- Coordinator-routed validator operation/assignment:
- Final commit/parent/subject/tree/paths observed by validator:
- Path/tree/mode/byte/delta equivalence:
- Applicable ignored records bound by the validator to final commit:
- Validator handoff returned to coordinator:
- No-change binding when applicable:
- Exactly one next action:

## Release-chain reconciliation

- Recovery path: immediate binding / advanced-state recovery
- Current observed repository/reference/artifact/publication state:
- Candidate located and exact parent/tree/path/mode/byte/digest proof:
- Complete intended release range identity:
- Ordered transition-ledger digest/reference:
- Generated release metadata transitions:
- Separately authorized release adjustments:
- Final integration identity and declared strategy proof:
- Immutable release reference or not required by plan:
- Artifact manifest/digest/export identity or not required by plan:
- Registry/publication identity/source/status or not required by plan:
- Per-executed-target publication results:
- Unselected applicable channel states and remaining obligations:
- Reused evidence and unchanged-byte proof:
- Revalidated evidence and invalidation reason:
- Applicable durable records reconciled to final proven state:
- Final current/released status:
- Duplicate dispatch excluded:
- Exactly one next action or none:

## Target-scoped readiness

- `candidate-or-artifact-validation: no`
- Preparation result per applicable target:
- Publication readiness per selected target:
- `operation-ready: false`
- Exact selected target set:
- Lifecycle status per unselected applicable channel:
- `release-ready: false -- EXACT_SELECTED_TARGET_SET`
- Exact claimed scope:
- Open blockers:
- Unchecked required scope:
- HOLD/deferred/N/A references:
- Validator identity/capability:
- Validation checkpoint:
- Candidate/result snapshot revalidated without candidate-file writes:
- Artifact derivation and byte-digest decision:

## Immutable publication state at readiness checkpoint

- `publication-authorized-at-readiness: false`
- `published-at-readiness: false`
- `post-publication-verified-at-readiness: false`

These historical values are immutable. Later publication and post-publication records reference this readiness record one-way; this record is never backfilled with references to them. The writer does not edit canonical readiness or publication records.

Any candidate, artifact, public promise, dependency, build input, required claim, or evidence mutation after this checkpoint invalidates readiness. Reopen under a new candidate identity and result snapshot; never rewrite this historical record.
