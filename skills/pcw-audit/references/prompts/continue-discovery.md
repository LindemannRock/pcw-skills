# Continue Discovery

```text
Continue the main audit for PACKAGE_HANDLE from AUDIT_RECORD_PATH.

Authority envelope: AUTHORITY_ENVELOPE
Result recipient: COORDINATOR_RETURN

Read AUDIT_WORKFLOW_ROOT/workflow.md, all files under AUDIT_WORKFLOW_ROOT/standards/, repository/package instructions, the current summary and Audit coordination section, scope/time contract, complete tracker, area/dependency/seam map, source inventory, current operation handoff (or a legacy Next Session Handoff during normalization), relevant finding details, and indexed evidence for AREA_ID.

Current baseline: BASELINE_SHA
Expected worktree: EXPECTED_STATE
Mode and remaining discovery budget: MODE / TIME_REMAINING
Declared area/slice: AREA_SCOPE

This remains a read-only audit session. Write only the canonical audit record, inventory artifacts, and referenced evidence appendices. Do not edit product source, tests, generated assets, documentation, translations/localizations, schemas, or application data. Do not run or delegate a writable fix.

Read every owned file, complete each applicable lens and capability row, trace supported paths end to end, check shared authorities and representative consumers, and avoid re-flagging settled items. The main audit—not an agent report—must apply the complete Finding Admission Gate before assigning an ID.

If material work expands into shared packages, broad static cleanup, disposable environments, CI redesign, database certification, test-suite rationalization, schema/data mutation, or customer-package restructuring, stop and return an exact separately budgeted expansion proposal. Do not absorb it.

At completion or budget limit, persist coverage completed, uncovered rows, admitted findings, rejected candidates worth preserving, unresolved questions, source state, and the next exact stop condition. Return the handoff to the coordinator. Present owner review only for admitted findings. Do not implement fixes or dispatch another operation.
```
