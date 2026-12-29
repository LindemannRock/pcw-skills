# PACKAGE_HANDLE — Pre-Release Software Audit

- **Lifecycle:** Pre-release
- **Record started:** YYYY-MM-DD
- **Status:** Active / Frozen
- **Release target:**
- **Mode:** Quick / Standard / Full
- **Request type:** Complete / Targeted / Change-triggered
- **Size and risk modifiers:**
- **Discovery budget:**
- **Current source snapshot:** VERSION / BASELINE_SHA / worktree state

## Applicable criteria

| Surface and ID | Source, version and criterion | Required, proposed, excluded or unresolved and why | Expected behavior | Evidence and result | Recheck trigger |
|---|---|---|---|---|---|

### Area contracts

| Stable area ID | Owner and contract | Exact claim | Covered inputs and dependencies | Required evidence | Reopen when | Accepted snapshot, predecessors, reason and replacement state |
|---|---|---|---|---|---|---|

| Producer | Consumer | Shared invariant | Check and evidence | Affected area IDs |
|---|---|---|---|---|

Preserve accepted IDs and history. Split or replacement areas require their own validation.

## Audit summary

- **Current state:** Not started / Active / Awaiting owner review / Fixing separately / Revalidating / Awaiting commit / Closing / Closed
- **Cycle:** CYCLE_ID
- **Open findings:**
- **Open supported release blockers:**
- **Accepted follow-ups:**
- **Closed areas:** N of N
- **Final seams:** Not required / Not started / Active / Complete
- **Pre-release audit final:** NO / YES
- **Release recommendation:** Not assessed / DELAY / PROCEED / PROCEED WITH ACCEPTED FOLLOW-UPS
- **Notes:**

## Audit coordination

- **Workflow/run and target:**
- **Current phase:**
- **Provider capabilities:** Managed workers / persistent IDs / separate contexts / read-write boundaries / cancellation-resumption / structured handoffs
- **Persisted execution mode:** managed-workers / manual-sessions / hybrid / owner selection required
- **Active operation:** None / OPERATION_ID — PLANNED / DISPATCHED / RUNNING / RETURNED / ACCEPTED / REJECTED / INTERRUPTED / STALE
- **Assignment reference:** None / provider worker/session ID / durable descriptive token
- **Active batch:** None / BATCH_ID
- **Writable owner / lease:** None / ROLE_OR_ASSIGNMENT / LEASE_ID and state
- **Baseline / current observed snapshot:**
- **Approved scope:** None / exact IDs, batch, paths/actions, exclusions, approval reference
- **Owned changed paths:** None / exact list
- **Expected unrelated paths:** None / exact list
- **Required handoffs:** None / exact operation, role, evidence, and result-snapshot requirements
- **Current blocker:** None / owner approval, missing handoff, stale state, ownership ambiguity, or other exact blocker
- **Returned handoffs:** None / exact operation, result snapshot, record/digest/location, disposition
- **Pending unadmitted candidates:** None / exact descriptions and queue route
- **Known gate blockers:** None / command, snapshot, evidence, owning batch/path, invalidation condition
- **Last accepted transition:**
- **Exactly one next action:**
- **Recovery instruction:** On `Continue PCW.`, re-observe the target and execute only the next action above; stop on ambiguity or staleness.

## Release boundary

- **First public date/version/tag/commit:** Pending
- **Boundary evidence:** Pending
- **Frozen date:** Pending

## Scope and time contract

- **Included scope:**
- **Excluded scope and reasons:**
- **Included file count / unassigned:** N / 0
- **Inventory:** SOURCE_INVENTORY_PATH
- **Areas, dependencies, and seams:**
- **Capability matrices:**
- **Checkpoint cadence:**
- **Budget stop condition:**
- **Handoff workflows:** DOCS_WORKFLOW / TRANSLATION_WORKFLOW / RELEASE_WORKFLOW

## Compatibility evidence and release handoff

- **Declared runtime / host-platform constraints and public claims:**
- **Compatibility-sensitive paths, seams, and assumptions:**
- **Applicable rows and roles:**
- **Invalidated rows and reasons:** None / …
- **Reusable rows and unchanged-input proof:** None / …
- **Separate host-platform/framework floor:**
- **Database/backend and manual/live evidence:** N/A / …
- **Exact release-workflow handoff:**
- **Audit-final / release-ready separation:** Confirmed

## Pre-release debt disposition

- **State:** Not started / Discovery / Awaiting owner review / Fixing separately / Revalidated / Complete
- **Deferred/accepted items revalidated:** N of N
- **Source-dependent N/A items revalidated:** N of N
- **Wrappers/fallbacks/deprecated paths reviewed:**
- **Schema/data/environment inventory:**
- **Owner decisions and approved batches:**
- **Cleanup/rollback plans:**

| Item | Type | Current evidence/consumers | Options | Owner decision | Batch | Status |
|---|---|---|---|---|---|---|

## Evidence appendix index

| Appendix | Scope | Snapshot | Review state | Canonical items |
|---|---|---|---|---|

## Area and lens map

| Area | Responsibility | Files | Dependencies | Seams | State |
|---|---|---:|---|---|---|

| Area | Trust | Input/output | Lifecycle | Persistence | Performance | Parity | Contracts | Maintainability | Tests/package |
|---|---|---|---|---|---|---|---|---|---|

## Next operation handoff

- **Coordinator-issued operation / active role:**
- **Current and next area:**
- **Starting commits / expected worktree:**
- **Allowed writes:**
- **Finding admission state:**
- **Owner-review state / approved batch:**
- **Inventory, lenses, matrices, dependencies, seams:**
- **Required pre-reads and checks:**
- **Known blockers/decisions:**
- **Authority envelope / assignment reference:**
- **Result recipient / explicit stop condition:**

## Tracker

| ID | Severity | Category | Area | Issue | Release class | Status |
|---|---|---|---|---|---|---|

## Finding details

Use the minimum finding record in [finding-admission.md](../standards/finding-admission.md).

## Area certificates and safety reports

Link each completed [Area Fix Safety Report](area-fix-safety-report.md), commit checkpoint, inventory/lens evidence, and handoff status.

## Final seams and closure

- **Final snapshot:**
- **Areas/certificates:**
- **Seams checked:**
- **Open findings/blockers:**
- **Accepted follow-ups and safeguards:**
- **Required gates/handoffs:**
- **Owner release decision:** Pending / recorded decision
- **Closure statement:**
