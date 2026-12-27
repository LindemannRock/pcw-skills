# Candidate and Artifacts

## Two-stage immutable identity

Before build, freeze a candidate source identity from:

- exact source/result snapshot and complete source manifest;
- candidate and version intent plus declared release type and channel;
- release-profile digest;
- direct declarations plus dependency resolution or lock digest;
- toolchain and build-profile identity;
- package-content allow/deny policy;
- independently frozen support/compatibility requirement-profile digest; and
- required input claims.

After build and post-build verification, assemble the [final release candidate envelope](../templates/release-candidate-envelope.md) from the unchanged candidate source identity plus:

- complete artifact inventory with byte digests;
- package-content results; and
- completed compatibility/scenario results; and
- exact result-bound evidence and dependent workflow claims.

This is not circular: an artifact derives from the already frozen candidate source identity, then becomes part of the final release candidate identity used for readiness.

The final identity is computed from the envelope's versioned canonical preimage. That preimage contains the digests of the source identity, inventories, result matrices, and evidence, but excludes the final identifier itself and every backlink, lifecycle/readiness record, revalidation report, publication record, and post-publication record. Preimage records never embed the final identity; later records reference it one way.

The completed support/compatibility and scenario matrices are downstream results. They bind to the candidate source identity and artifact digests, then enter only the final envelope. They are not inputs to the candidate source identity; only the independent frozen requirement-profile digest is.

Branch names, dates, semantic versions, mutable tags, channel labels, destination references, and `latest` may describe intent or location but do not identify a candidate alone.

## Freeze, build, recapture, verify

1. Freeze the complete candidate source manifest and candidate source identity.
2. Execute only the externally supplied bounded build plan allowed by the release authority.
3. Inventory every artifact and its complete package contents.
4. Compute each artifact's byte size and adopter-selected byte digest.
5. Recapture candidate inputs after build.
6. Prove those inputs equal the frozen candidate source identity.
7. Verify contents, digests, and declared scenarios against the artifacts after build.
8. Assemble the final release candidate envelope and derive its identity without mutating or back-linking any input.

Any source-candidate mutation between freeze and post-build verification makes the artifacts stale. Rebuild or refreeze; do not carry results forward by name.

## Determinism and explained variation

When deterministic output is required, repeat under the declared build profile and compare bytes or normalized artifacts according to a frozen rule. A difference fails unless the profile explicitly permits the exact variable field and demonstrates that it does not change the delivered behavior or prohibited contents.

“Builds are not deterministic” is not a sufficient explanation. Record each variable input, why it is permitted, how it is bounded, and what comparison still proves equivalence.

## Package contents

Inventory every packaged entry by logical path, type, byte size, byte digest where applicable, generated/authored state, source inputs, matched allow and deny rules, disposition, and evidence. Verify generated assets came from their named source inputs. Check for undeclared binaries, development files, private workflow records, source secrets, credentials, caches, temporary output, host paths, and other adopter-defined exclusions.

Package-content success does not prove semantic correctness or runtime behavior.

## Artifact and repository separation

Repository transition acceptance does not prove artifact derivation. Kernel acceptance evaluates repository records only; it neither runs a build nor proves that bytes came from a candidate. Release readiness requires separate demonstrable derivation and post-build verification.

The current workflow cannot authenticate authority or provenance. Version-1 evidence and evaluation artifacts use unkeyed integrity and are not cryptographically linked. An adopter may supply an external authenticated provenance or attestation system and record its results. This package records signing policy but does not sign or attest.

## Pre-commit candidate and final-commit binding

When readiness work precedes an owner commit, record a repository-neutral candidate identity containing the starting revision, exact authorized path set, candidate tree/content identity, canonical bounded binary delta digest, real staged/unstaged/untracked observations, owned/unrelated paths, target/version/release type, evidence decisions, applicable workflow statuses, and exactly one next action.

The repository adapter supplies the concrete algorithm. It must build candidate identity in disposable owned state, preserve the real index, verify the exact path set including additions, deletions, and mode changes, and clean temporary state on success, failure, timeout, and interruption.

After commit, discover the candidate-carrying owner commit rather than asking the owner for a discoverable identifier. On the immediate path, require the expected parent plus exact path, tree, mode, byte, and canonical delta-digest equivalence.

Current repository state need not remain that commit. When a persisted release
execution plan authorized later transitions, locate the candidate within the
declared ancestry or prove its adopter-declared equivalent-delta mapping, then
apply [release-chain reconciliation](release-chain-reconciliation.md). The
complete release range, candidate carrier, generated metadata, adjustments,
integration result, immutable reference, artifact, and publication identity stay
distinct. Any mismatch invalidates only the affected identity and evidence
dependencies. A no-change candidate binds to the current revision and requires
no commit.
