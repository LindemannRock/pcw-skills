# Start a Report-Only Release Readiness Audit

Apply the release workflow in report-only mode.

1. Read the adoption profile, lifecycle record, terminology, and all release standards.
2. Freeze exact repository/candidate scope, release type, channel, profile digest, evidence boundary, and stop conditions.
3. Inventory candidate truth, dependencies/effective floors, support matrix, build/artifact expectations, package-content policy, gates, scenarios, dependent workflow claims, and distribution metadata.
4. Treat existing public metadata and previous releases as witnesses; HOLD conflicts.
5. Run only read-only bounded evidence already authorized.
6. Record pass, fail, stale, partial, unchecked, N/A, deferred, HOLD, and broken-runner states distinctly.
7. Do not edit, normalize, generate, stage, commit, tag, sign, push, publish, submit, deploy, promote, or communicate.
8. Return exact blockers and the smallest proposed writer or owning-workflow authority. Do not set readiness merely because the audit found no obvious issue.
