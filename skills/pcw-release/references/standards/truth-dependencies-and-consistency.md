# Truth, Dependencies, and Consistency

## Reconcile governed inputs

The adoption profile declares ownership and authority ordering for version declarations, manifests, locks, dependency policy, changelog, release notes, support promises, docs/localization checkpoints, edition or feature metadata, listing/distribution metadata, migration/schema history, and package contents.

Existing READMEs or equivalent overview documents, listings, public pages, previous artifacts, mutable registries, and earlier releases are witnesses. They may expose drift but do not override governed current source automatically. When authoritative inputs conflict, record HOLD and the owner needed to resolve it.

Each declared distribution channel establishes applicability before lifecycle
status from positive governed evidence. Absence of publication evidence alone
does not prove applicability. References, artifacts, destination versions,
repository releases, listings, and hosted deployments remain distinct evidence
unless the adopter declares and proves their relationship. Publication through
one channel proves nothing about another channel's applicability or lifecycle.

## Consistency matrix

For every public promise or candidate fact, record all declaring locations, governed value, profile rule, observed value, snapshot, evidence, and disposition. Verify both directions:

- every governed release fact appears consistently in every required public surface; and
- every public claim is supported by the exact candidate and profile.

A missing declaration and a contradictory declaration are different failures. Edition/feature availability, migration expectations, docs/localization currentness, and distribution metadata are part of consistency when declared in scope.

## Dependency dimensions

Record separately:

- direct declared minimum and allowed range;
- exact resolved or locked version;
- transitive effective minimum or conflict;
- optional and peer relationship rules;
- runtime, operating environment, platform/framework, data/storage, and architecture floors;
- channel-specific constraints; and
- security or policy constraints.

A lock demonstrates one resolution, not every supported resolution. A selected current version does not prove the declared minimum. A transitive package may raise the effective floor even when the direct declaration did not change.

## Floor changes

Do not raise a minimum because a newer release exists or happens to be installed. Require a demonstrated API, behavior, compatibility, or security need, the owning policy authority, evidence at the proposed floor, and synchronized manifests, public requirements, support matrices, documentation, metadata, and release notes.

If the floor cannot be resolved reproducibly where resolution applies, readiness HOLDs. Optional or peer packages must state how absence, presence, and incompatible versions behave.

## Historical reproduction

An insecure or obsolete dependency may be used only in an explicit isolated reproduction profile with containment, no production reuse, exact cleanup, and a clear statement that its result cannot satisfy ordinary readiness.
