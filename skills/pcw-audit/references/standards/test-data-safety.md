# Test Data Safety

Tests and verification runners must leave the environment at its supported starting baseline except for independently attributable owner activity.

## Ownership requirements

Every test owns every resource it creates, including:

- database rows, users, permissions, sessions, queue jobs, and temporary tables;
- cache and key-value entries;
- files, directories, processes, workers, containers, networks, and volumes;
- remote provider objects;
- browser users, profiles, cookie jars, and storage;
- settings or pre-existing records it temporarily modifies.

Use unique run/test identifiers and retain exact IDs, keys, handles, paths, and process identities. Register cleanup immediately after successful creation. Run cleanup and restoration through guaranteed teardown, `finally`, process-exit, timeout, and interruption paths.

## Prohibited cleanup

- Truncating or broadly deleting shared tables
- Flushing shared cache or key-value databases
- Deleting queue jobs, sessions, files, or provider objects not proven test-owned
- Restoring whole snapshots over concurrent owner activity
- Depending on a later test or blanket post-suite cleanup to hide residue
- Reusing the owner's browser profile, credentials, cookies, or active session
- Manufacturing unsupported corruption solely to create a regression

Marker or prefix cleanup is a recovery aid. Prefer exact identifiers whenever available, and ensure markers cannot overlap customer data.

## Baseline and residue proof

For stateful or high-risk families:

1. snapshot protected state using bounded, non-secret evidence;
2. seed controlled protected owner rows/keys where safe;
3. run success, failure, timeout, and interruption paths;
4. clean exact owned resources;
5. compare the post-run state with the baseline;
6. report unexplained movement rather than erasing it.

A suite that currently performs broad cleanup must not be run against owner/customer state. Stop and propose a separately scoped isolation prerequisite.

## Disposable environments

Disposable environments are appropriate when required by the supported product contract, but creating one can become a material infrastructure project. If provisioning expands beyond the approved audit/fix boundary, stop for renewed owner approval. The proposal must define ownership, credentials, fixtures, cleanup, cost, package boundaries, and failure recovery.

## Packaging boundary

Development and test infrastructure must not enter customer/release packages unless it is an intentional supported product surface. Verify package/export rules exclude applicable tests, fixtures, CI files, hooks, local scripts, credentials, browser profiles, caches, and environment scaffolding. Release packages must be buildable without owner-private fixtures.
