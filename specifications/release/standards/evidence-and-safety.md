# Evidence and Safety

## Executable evidence plans

Executable plans are externally supplied, finite, immutable, and hash-pinned where supported. Every check declares exact executable identity, argv, environment, working boundary, closed stdin, timeout, combined-output limit, expected classification, candidate/result snapshot, and cleanup ownership. No implicit shell is permitted.

Capture candidate state before and after each check. A passing result binds only to the exact unchanged result snapshot and declared plan. A changed candidate makes evidence stale.

Core evaluation and record verification remain local, deterministic, read-only, and network-independent. A workflow may separately authorize bounded network or external-environment evidence; that evidence states endpoint, data exposure, credentials boundary, observation time, and limits.

## Failure classification

An ordinarily launched check that exits with an expected nonzero result creates a failed evidence record. A runner that cannot launch, uses the wrong executable, times out without a declared check result, exceeds output bounds, is interrupted, observes mutation, or cannot guarantee cleanup is broken and creates no check evidence record.

Never convert a broken runner into a failed or passing check. Record infrastructure failure separately and keep readiness false.

## Cleanup

Every test or build owns and cleans its processes, process groups, files, directories, containers, browser profiles, sessions, caches, credentials, ports, and temporary state on success, ordinary failure, infrastructure failure, timeout, and interruption. Restore modified pre-existing state exactly. Do not erase shared state, owner data, or unrelated work to hide residue.

Cleanup failure is an infrastructure failure and blocks readiness where the resource is in scope.

## Privacy

Portable records contain logical identifiers, repository-relative paths, sanitized summaries, bounded counts, and hashes where sufficient. Do not retain secrets, tokens, credentials, raw sensitive output, personal data, private absolute host paths, environment dumps, or publication credentials.

Secrets and sensitive diagnostic material stay in adopter-controlled protected systems and are referenced through non-secret identifiers. Hashes do not automatically anonymize low-entropy secrets.

## Capability limits

Automated evidence establishes only facts inside its declared parser, environment, scenario, and observation boundary. It cannot alone prove product correctness, policy appropriateness, release-note completeness, migration or data safety, audience clarity, linguistic quality, or manual interactions outside its capability.

This workflow is not a hostile-code sandbox, build system, package manager, test harness, vulnerability scanner, signer, attestor, publisher, deployment system, catalog client, or semantic/product oracle.
