# Final Release Candidate Envelope

## Canonical preimage

- Envelope schema/version:
- Identity/digest scheme from adoption profile:
- Frozen candidate source identity:
- Candidate/source manifest digest:
- Release type/version intent/channel/scope:
- Release-profile digest:
- Dependency resolution/lock digest:
- Toolchain/build profile digest:
- Artifact inventory digest:
- Package-content entry inventory digest:
- Package-content policy/result digest:
- Completed support/compatibility result matrix digest:
- Completed lifecycle-scenario result matrix digest:
- Required evidence-set digest/references:
- Dependent workflow claim-set digest/references:
- Post-build source-candidate recapture identity:
- Permitted non-determinism decision digest:

The adopter's versioned canonical serialization and digest policy applies to exactly the fields above. It excludes the final identity field below, all backlinks or annotations, lifecycle/readiness and revalidation records, publication records, and post-publication records.

## Derived identity

- Final release candidate identity:
- Canonical-preimage byte length:
- Canonical-preimage digest:
- Assembly evidence/reference:

No artifact, matrix, evidence, lifecycle, or publication record used in the canonical preimage embeds this final identity. Later records may reference it one way.
