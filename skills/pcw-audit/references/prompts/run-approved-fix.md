# Run Approved Fix

```text
Run a separate fix session for PACKAGE_HANDLE.

Authority envelope: AUTHORITY_ENVELOPE
Operation assignment: ASSIGNMENT_REFERENCE
Writable lease: WRITABLE_LEASE_ID
Result recipient: COORDINATOR_RETURN
Approved batch: BATCH_ID
Exact finding IDs: FINDING_IDS
Owner approval: OWNER_APPROVAL_RECORD
Starting commit(s): BASELINE_SHA
Approved repositories/paths: APPROVED_PATHS
Explicit exclusions: EXCLUSIONS
Commands: FOCUSED_TEST_COMMAND / FULL_TEST_COMMAND / QUALITY_GATE_COMMAND / BUILD_COMMAND

Read repository/package instructions, AUDIT_WORKFLOW_ROOT/workflow.md, AUDIT_WORKFLOW_ROOT/standards/coordination-and-writable-ownership.md, AUDIT_WORKFLOW_ROOT/standards/test-data-safety.md, AUDIT_WORKFLOW_ROOT/standards/repository-and-commit-safety.md, AUDIT_WORKFLOW_ROOT/templates/fix-handoff.md, the complete canonical tracker and current handoff, and the approved finding details.

You are the fix role, not the main audit or coordinator. Do not assign findings, change canonical statuses or dispositions, close areas, mark work Done, approve your own work, stage, commit, release, redispatch work, or mutate unapproved data. Stop before writing if exact owner approval or the matching active writable lease is absent or stale.

Before editing, verify the expected commits/worktree and reconfirm each admitted finding on current source. Admission must already contain a supported trigger, product responsibility, reachability, impact, exposure, safeguards, and proportionate boundary. If any is missing or contradicted, stop read-only and return it to the main audit. Do not manufacture a fixture or expand the contract to justify the finding.

Trace each approved finding end to end across callers, inputs, orchestration, writes, reads, caches, queues/jobs, consumers, variants, failures, maintenance, and dependencies. If the concrete correction materially differs, crosses packages, changes schema/data/public contracts, or expands into broad static analysis, test infrastructure, disposable environments, CI redesign, database certification, or package restructuring, stop and request renewed owner approval with an exact proposal.

Implement only the smallest approved correction. Sweep implementation and capability siblings within scope. Add supported regression proof with exact test-data ownership and guaranteed cleanup. Run applicable focused checks and only those complete gates whose recorded invalidation condition has changed. Report documentation/localization/CI triggers to the coordinator; do not appoint or route their writers yourself.

Record every newly discovered concern as an unadmitted candidate. Do not assign it an ID, edit it, or start another batch. If it is an unavoidable prerequisite, stop before expansion and return the exact amended boundary for renewed owner approval.

Return an uncommitted, unstaged Fix Handoff to the coordinator with exact changed files, diff, traces, focused versus complete gates/counts, cleanup evidence, handoff triggers, scope deviations, unadmitted candidates, gate attribution, and remaining risks. Relinquish writable ownership while the batch lease remains active for the dirty worktree. Do not select the validator or independently accept the result.
```
