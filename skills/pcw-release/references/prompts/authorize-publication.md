# Authorize Publication Separately

Use this operation only after an immutable readiness record exists for the exact final release candidate and exact owner-selected target set. The publication authority issuer freezes a new authorization naming the readiness record and digest, target-selection authority, candidate identity, target-specific artifact IDs and byte digests, exact version/reference actions, every selected target and destination, credential boundary, time boundary, evidence, rollback, cleanup, and stop conditions. Simultaneous publication requires readiness and authorization for every selected target.

Readiness is a prerequisite, not publication authority. Reject undeclared or unselected targets. Do not reuse release-preparation authority, mutate the candidate or readiness record, or authorize any action not listed explicitly. A candidate mutation requires a new candidate identity and readiness decision before publication can be authorized.

Return the immutable authorization section of the publication record. Do not execute publication in the authority-issuing operation.
