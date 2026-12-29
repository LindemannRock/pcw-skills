# Owner Review

```text
Act as the main audit at the owner-review checkpoint for PACKAGE_HANDLE.

Authority envelope: AUTHORITY_ENVELOPE
Result recipient: COORDINATOR_RETURN

Read AUDIT_RECORD_PATH, AUDIT_WORKFLOW_ROOT/workflow.md, AUDIT_WORKFLOW_ROOT/standards/compatibility-invalidation-and-release-handoff.md, AUDIT_WORKFLOW_ROOT/standards/coordination-and-writable-ownership.md, AUDIT_WORKFLOW_ROOT/standards/finding-admission.md, AUDIT_WORKFLOW_ROOT/standards/release-blocker-classification.md, and AUDIT_WORKFLOW_ROOT/templates/owner-review-summary.md. Confirm every presented item already passed admission and is recorded canonically. Do not present unresolved candidates as findings.

Produce one self-contained summary for every admitted finding: plain issue, supported trigger, current outcome, concrete impact/exposure, safeguards, smallest correction, explicit exclusions, risks, regression/manual checks, handoffs, and release-blocker/follow-up classification. Group unambiguous defects into a proposed coherent batch. Ask separate questions only for genuine product policy, compatibility, migration/data, shared infrastructure, risk acceptance, or materially different corrections.

No audit request is fix authorization. Do not edit product source or launch a fix. The human owner must explicitly approve exact finding IDs and a batch, amend them, reject them, defer them, or accept them with safeguards.

After the owner decides, update only the canonical audit record with the exact decision, approved batch, constraints, release classification, and operation handoff. Return it to the coordinator and stop. If the owner has not yet decided, ask for the decision and make no status change that implies approval. Never ask the owner which prior session should continue.
```
