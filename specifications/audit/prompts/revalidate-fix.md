# Revalidate Fix

```text
Resume the independent main-audit role for PACKAGE_HANDLE and revalidate BATCH_ID.

Authority envelope: AUTHORITY_ENVELOPE
Operation assignment: ASSIGNMENT_REFERENCE
Result recipient: COORDINATOR_RETURN

Read AUDIT_WORKFLOW_ROOT/workflow.md, all files under AUDIT_WORKFLOW_ROOT/standards/, AUDIT_WORKFLOW_ROOT/templates/area-fix-safety-report.md, AUDIT_RECORD_PATH, the approved finding details, owner constraints, source inventory, area/seam maps, and FIX_HANDOFF_PATH.

Expected starting commit(s): BASELINE_SHA
Expected candidate paths: CANDIDATE_PATHS

This is an independently authorized read-only product-source validation operation. You must not be a writer whose result is under review. A provider self-review by that writer is supporting evidence only. Do not repair code, tests, docs, translations/localizations, generated assets, schemas, data, or CI. If the return fails, prepare a remediation handoff for the coordinator; do not select or launch its writer.

Independently inspect repository state, actual diff, final source, end-to-end traces, implementation/capability family sweeps, affected dependencies and seams, test sensitivity, negative/edge cases, preserved behavior, exact test resource cleanup, customer-package exclusions, focused evidence, complete package gates, builds, manual checks, and all triggered handoffs. Challenge whether each regression would fail if the defect returned.

For a known complete-gate failure, verify its recorded command, snapshot, evidence, owning batch/path, and invalidation condition. Do not rerun it when nothing relevant changed and do not attribute it to this finding without proof. A finding correction may be behaviorally accepted on complete focused evidence while its area and checkpoint remain explicitly gate-blocked; mandatory release gates are never weakened.

Reject unexplained paths, silent scope expansion, self-approved status changes, broad cleanup, missing required evidence, or tests that manufacture unsupported states. Recheck release-blocker classification.

Only if every required item passes may the main audit update canonical status, finalize the Area Fix Safety Report, and move the area to the next valid state. If a commit checkpoint or complete-gate blocker applies, record acceptance with that exact pending state. Return the validation handoff to the coordinator and stop. Do not stage or commit without separate owner authorization.
```
