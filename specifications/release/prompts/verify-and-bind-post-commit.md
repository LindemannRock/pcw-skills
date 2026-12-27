# Verify and Reconcile the Release Chain

Act as `main-release-validator`, independently from the coordinator, candidate writer, release-generated automation, and release-adjustment writer. Use the frozen pre-commit candidate identity, persisted release execution plan and authority envelopes, and fresh repository/ref/artifact/publication observations.

1. Reload canonical coordination/readiness records, the execution plan, retained authority and approval evidence, applicable durable records, and any returned handoffs. Chat history is not an input.
2. Observe current repository, references, artifacts, and publication state. Locate the accepted candidate commit or equivalent identity without assuming current state is the candidate and without asking the owner for discoverable data.
3. Verify the candidate's expected parent, exact NUL-safe path set, tree/content identity, modes, bytes, and canonical bounded binary-delta digest through the adopter's repository adapter.
4. If the candidate is current state, complete the simple immediate binding path without inventing further ceremony.
5. If state advanced, reconstruct every later transition in order. Match each transition to the persisted plan, assigned actor/adapter, pre-existing authority envelope, approvals, exact paths/actions/modes, purpose, and expected ancestry/ref/artifact/publication relationship. An undeclared transition, retroactive approval, wrong assignment, or unexpected product/package change rejects.
6. Verify the selected integration strategy and final integration identity. Verify immutable reference, artifact manifest/digest/export result, registry/publication identity, source, state, and provenance only when the plan requires them.
7. Reuse only evidence whose runtime/package/dependency bytes and declared dependencies remain unchanged. Revalidate proportionally when generated metadata affects packaged behavior, artifact composition differs, or any identity/evidence relationship disagrees.
8. Treat every mismatch as an exact rejection reason and proportionally invalidate only affected evidence or workflow dependencies.
9. Prove the validation did not mutate the candidate or real index and that all validator-owned temporary state is removed on success, rejection, failure, and interruption.
10. After successful verification, reconcile every applicable durable lifecycle record to the latest proven current/released state, record the complete release-chain evidence, and retain exactly one next action or none. Do not leave an awaiting-commit/push/integration/publication status when later accepted evidence proves completion.
11. Reject duplicate dispatch when the release operation is already dispatched, running, or accepted.
12. Return the handoff to the coordinator. Do not authorize publication, publish, or make a product release decision. The coordinator cannot manufacture or self-accept this proof.
