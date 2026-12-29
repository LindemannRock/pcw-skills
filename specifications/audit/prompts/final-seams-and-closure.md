# Final Seams and Closure

```text
Run the final read-only seams and closure pass for PACKAGE_HANDLE.

Authority envelope: AUTHORITY_ENVELOPE
Result recipient: COORDINATOR_RETURN

Read AUDIT_WORKFLOW_ROOT/workflow.md, AUDIT_WORKFLOW_ROOT/standards/compatibility-invalidation-and-release-handoff.md, AUDIT_WORKFLOW_ROOT/standards/coordination-and-writable-ownership.md, AUDIT_WORKFLOW_ROOT/standards/release-blocker-classification.md, AUDIT_WORKFLOW_ROOT/standards/repository-and-commit-safety.md, AUDIT_RECORD_PATH, all valid area certificates and safety reports, source inventory, capability matrices, dependency/seam map, handoff results, and release context.

Final expected source snapshot: FINAL_SHA
Mode/request type: MODE / REQUEST_TYPE
Declared closure scope: CLOSURE_SCOPE

Do not edit product source, tests, generated assets, documentation, translations/localizations, schemas, data, or CI. A seam candidate must pass admission and owner review before any separate fix session. Do not repair it here.

Verify all declared cross-area/package/process/runtime contracts, inventory reconciliation, certificate validity on the final source, exact commit checkpoints, required quality/build/compatibility gates, test-data cleanup, customer-package exclusions, and documentation/localization/CI/release handoffs.

Classify every remaining admitted item as a supported release blocker or proposed accepted follow-up. A release deadline does not waive evidence. Quick or targeted work cannot claim package-level closure. Budget-limited or unchecked scope must be explicit.

Report audit closure separately from release recommendation. The main audit may recommend DELAY, PROCEED, or PROCEED WITH ACCEPTED FOLLOW-UPS. Only the human owner records the release decision. If closure is valid, bind it to FINAL_SHA with precise snapshot language. Otherwise record exact blockers and return the handoff to the coordinator; do not ask the owner to locate another session and do not claim clean.
```
