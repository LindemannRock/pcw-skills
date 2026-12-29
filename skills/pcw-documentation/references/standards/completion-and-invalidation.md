# Completion and Invalidation Standard

## Required completion axes

Assess each applicable page, asset, coverage row, and declared scope independently for:

1. accuracy;
2. completeness and source coverage;
3. audience usefulness and readability;
4. navigation, link, and shipped-media integrity;
5. examples and commands, when applicable; and
6. metadata and version coherence.

Each axis is `current`, `failed`, `stale`, `unchecked`, `not-applicable` with reason, or `blocked` with exact dependency. One passing axis cannot compensate for another.

Illustration status is recorded separately as `not-required`, `ready`, `planned`, `missing`, `stale`, or `blocked`. Illustration state is non-blocking unless the authority explicitly requires it. A broken shipped media reference is always assessed under navigation/link/media integrity and may block currentness.

Automated formatting, schema, link, navigation, media, and example checks provide bounded evidence. They cannot prove semantic accuracy, coverage classification, or audience usefulness. Those axes require independent semantic review evidence tied to source units, pages, audiences, and the result snapshot. The qualified reviewer may be a human or automated system; independence, capability, and retained evidence are required.

## Binary currentness

The main validator may record `documentation-current: true` only when:

- the claimed result snapshot is exact and captured;
- source and documentation inventories are complete for the claimed scope;
- every required coverage row has a current disposition;
- every applicable axis is current or explicitly not applicable with a valid reason;
- no blocking gap, fired deferral trigger, broken shipped media, or unresolved authority conflict remains;
- required automated evidence passed at the result snapshot;
- required semantic and usefulness reviews were independently completed;
- actual changed paths remained within authority;
- writer handoff and cleanup evidence were revalidated; and
- unchecked scope is empty for the claim.

Otherwise record `documentation-current: false` and list blockers. A partial review additionally names every unchecked source root, source unit, page family, audience, axis, dependency, and seam.

## Dependency and invalidation rules

- Authoritative-source changes invalidate dependent source-inventory, coverage, content-accuracy, example, metadata, and lifecycle claims through exact typed dependency selectors.
- A documentation page change invalidates that page's verified-axis claims and dependent navigation, coverage, or supporting-home claims.
- Navigation, manifest, shared-template, generator, or documentation-policy changes invalidate every declared dependent page and inventory claim.
- A fired deferred-item trigger reopens the row and invalidates dependent coverage/currentness claims.
- A changed shipped asset invalidates its asset verification and dependent page/media-integrity claims.
- An unchanged claim may carry from baseline to result only when the complete transition is coherent and none of its exact kernel dependency selectors matches a changed path.
- Endpoint mismatch or inconsistent transition shape makes baseline claims indeterminate rather than current.
- Claims already verified at the exact result snapshot remain current unless separately contradicted by evidence.

Do not use broad undocumented inference to carry claims. If dependencies are incomplete, mark the claim unchecked or stale and repair the dependency map before closure.

## Change-triggered maintenance

Change-triggered source maintenance uses two transitions and never evaluates them as one writer change:

1. Acquire the complete `S0` to `S1` trigger transition from the owning source/product workflow, including its own authority and provenance. Consume it read-only; documentation maintenance cannot invent or approve it.
2. Evaluate documentation dependency selectors against that trigger using the supplied trigger authority. Reopen only affected rows and declared downstream dependencies.
3. Challenge carried-forward claims where the dependency map may be incomplete and add newly proved dependencies before revalidation.
4. If a correction is needed, freeze a new documentation-writer authority anchored exactly to `S1`. It denies source paths and governs only the docs-only `S1` to `S2` correction and its evidence.
5. Independently validate currentness at `S2`, requiring source truth at `S1` and `S2` to be unchanged during writer work. Never apply the source-denied writer authority to the historical `S0` to `S1` trigger.
6. If the trigger itself contains docs-only changes and no further correction is needed, independently revalidate the affected graph directly at `S1`. Do not synthesize a correction; if tooling requires an additional transition record, use only a coherent no-change `S1` to `S1` transition with an empty manifest and result-bound evidence.
7. If trigger authority or provenance is missing, do not manufacture kernel acceptance. Endpoint/manifest uncertainty is indeterminate, known affected claims remain stale until valid revalidation, and incomplete downstream impact is reported partial.
8. Preserve unaffected current claims only through each exact coherent transition and report any unchecked impact graph as partial rather than restarting an unrestricted review silently.

Currentness is a snapshot claim, not a permanent certificate.
