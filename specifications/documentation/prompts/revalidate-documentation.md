# Revalidate Documentation

Act as the independent main validator for a returned documentation writer handoff.

1. Read the workflow, standards, lifecycle record, inventories, coverage map, deferrals, gaps, page matrix, authority, and writer handoff completely.
2. Independently capture and inspect the actual writer baseline-to-result transition. For change-triggered work, separately verify the owning workflow's `S0` to `S1` trigger authority/provenance and the docs-only writer transition `S1` to `S2`; never combine them.
3. Verify every writer changed path/action against typed allowed/denied selectors; require authoritative source unchanged from `S1` through `S2` and unrelated protected paths unchanged.
4. Recheck affected source truth, coverage rows, primary/supporting homes, pages, navigation, metadata, examples, shipped media, assets, and fired deferrals.
5. Independently assess all applicable completion axes. Do not substitute passing automation for accuracy, coverage classification, or audience usefulness.
6. Verify required evidence at the result snapshot and distinguish runner failure from an ordinary failed check.
7. Review cleanup, privacy, no-network, and publication/commit boundaries.
8. Treat kernel acceptance only as transition eligibility. Reverify the immutable pre-write authority and actual content; authority may have been issued earlier by this main validator, but it cannot be expanded after writer execution starts. Version-1 artifacts are unkeyed and unlinked.
9. If any correction, evidence, dependency, or axis is incomplete, return an exact remediation boundary to a separate writer session. Do not repair it here.
10. Record `documentation-current: true` only for the exact result snapshot when every required axis is current, no blocking gap exists, and unchecked scope is empty. Otherwise record false with blockers and partial scope.
