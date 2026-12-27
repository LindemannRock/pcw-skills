# Minimal Sanitized Example

This fictional example shows the lifecycle without real repositories, findings, commits, or private data.

## Contract

- **Package:** `example-queue-library`
- **Lifecycle:** Post-release
- **Mode:** Quick
- **Request:** Targeted review of newly created jobs being skipped by a long-running worker
- **Discovery budget:** 3 reviewer-hours
- **Source snapshot:** `BASELINE_SHA`
- **Inventory:** 14 authored files in two areas; zero unassigned
- **Claim boundary:** Targeted path only, not package-level closure
- **Execution mode:** Hybrid, persisted once
- **Coordinator state:** No active batch; exactly one next action

| Area | Responsibility | Files | Seam |
|---|---|---:|---|
| A1 | Job creation and persistence | 5 | transaction → queue |
| A2 | Worker lookup and execution | 9 | worker cache → persisted job |

## Read-only discovery

The main audit traces:

```text
supported create request
→ transaction commits a new job type
→ worker receives the queued identifier
→ worker reads a process-local catalogue populated before commit
→ identifier is absent
→ worker reports success without executing work
```

An isolated supported reproduction confirms the behavior without modifying owner data. Manual database mutation and invalid configuration are not involved.

## Admission

`FINDING-001` passes because the audit proves:

- a normal product producer and supported long-running worker;
- current-source responsibility and reachability;
- a violated “queued work executes or fails truthfully” contract;
- practical, timing-dependent exposure;
- a persistent skipped-work impact with a manual recovery;
- existing logs but no truthful queue failure;
- a narrow correction at worker catalogue refresh;
- a durable regression test using exact owned fixtures.

The coordinator receives the audit handoff and presents the owner-review summary. It classifies the finding as a straightforward release blocker and proposes `BATCH-001`. The owner explicitly approves that exact batch.

## Separate fix session

The coordinator freezes the fix Authority Envelope, acquires the target's only writable lease, and dispatches the fix. The fix session verifies `BASELINE_SHA`, traces creation through execution and recovery, changes only the worker lookup boundary and its behavioral tests, and returns an unstaged Fix Handoff to the coordinator. It does not edit the audit tracker, mark the finding done, or select its validator.

During verification, the fix session discovers that building a new multi-database CI platform would exceed the Quick audit. It stops that expansion and reports it as a separately estimated proposal. The coordinator presents the one decision; the owner declines the expansion because the supported behavior is already verified by the package's existing isolated test environment.

## Main-audit revalidation

The main audit independently confirms:

- the diff contains only approved paths;
- the test fails against the old behavior and passes with the correction;
- deletion and disable races still skip truthfully under the established policy;
- test rows, queue messages, cache keys, files, and processes are exactly cleaned;
- `QUALITY_GATE_COMMAND` passes;
- customer packaging excludes tests and local fixture tooling.

The coordinator dispatches a distinct read-only validation operation. The main audit accepts the fix but records the commit checkpoint as pending. The owner commits it as `COMMIT_SHA`; the audit verifies the parent, paths, diff identity, and clean audit-owned worktree. The coordinator then releases the lease and selects the next audit action.

## Closure and release

The targeted seam closes on `COMMIT_SHA`. Because Quick mode reviewed only one path, the record says:

> The declared targeted audit scope for new-job worker visibility was completed on `COMMIT_SHA`. This does not claim package-level audit closure.

No supported blocker remains in the targeted scope. A broader CI matrix proposal remains a non-blocking owner-declined expansion, not silently completed audit work. The main audit recommends release; the owner records the release decision separately.
