# Start Audit

Copy and replace placeholders:

```text
Start a software audit for PACKAGE_HANDLE at PACKAGE_ROOT.

Authority envelope: AUTHORITY_ENVELOPE
Result recipient: COORDINATOR_RETURN

Before acting, read AUDIT_WORKFLOW_ROOT/workflow.md, AUDIT_WORKFLOW_ROOT/terminology.md, AUDIT_WORKFLOW_ROOT/standards/coordination-and-writable-ownership.md, AUDIT_WORKFLOW_ROOT/standards/finding-admission.md, AUDIT_WORKFLOW_ROOT/standards/scope-and-time-control.md, AUDIT_WORKFLOW_ROOT/standards/test-data-safety.md, AUDIT_WORKFLOW_ROOT/standards/repository-and-commit-safety.md, AUDIT_WORKFLOW_ROOT/standards/compatibility-invalidation-and-release-handoff.md, and AUDIT_WORKFLOW_ROOT/standards/release-blocker-classification.md. Read repository/package instructions and existing lifecycle records completely.

Apply Select applicable criteria and preserve accepted IDs. If no map exists, follow Propose the first area map. Record area contracts and shared checks before assessing coverage.

Mode: QUICK | STANDARD | FULL
Request type: COMPLETE | TARGETED | CHANGE_TRIGGERED
Declared scope: SCOPE
Discovery budget: TIME_BUDGET
Release target/deadline: RELEASE_CONTEXT
Canonical record: AUDIT_RECORD_PATH
Inventory output: SOURCE_INVENTORY_PATH

This is an audit session. Product source, tests, generated assets, public documentation, translations/localizations, schemas, and application data are read-only. You may write only the canonical audit record, declared source inventory, and referenced evidence appendices. Do not launch a writable fix agent or implement a fix.

Record every participating repository's root, baseline commit, staging/worktree state, and unrelated changes. Stop only if overlap cannot be isolated. Determine lifecycle, reconcile existing findings/decisions, select the correct template, and freeze a finite contract: included files, exclusions, one primary area per file, lenses, dependencies, seams, capability matrices, mode/time boundaries, required handoffs, and explicit stop conditions.

Quick is one named slice and cannot claim package closure. Standard is a bounded multi-area or complete small-package review. Full is a complete phased package baseline. Time pressure never weakens admission or authorization.

Apply the Finding Admission Gate before every ID. Keep unresolved candidates unnumbered. Exclude speculative corruption, invalid trusted inputs, unverified history, cleanup taste, and test-manufactured states.

At the first of: scope contract complete and requested discovery phase complete, owner review required, budget exhausted, or material scope/infrastructure expansion discovered, persist evidence and return a structured handoff to the coordinator. Do not edit product source or select/dispatch the next operation.
```
