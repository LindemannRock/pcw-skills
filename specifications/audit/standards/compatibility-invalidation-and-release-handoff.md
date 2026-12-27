# Compatibility Invalidation and Release Handoff

## Audit authority

The audit owns read-only inspection of declared runtime and host-platform/framework constraints, public compatibility claims, dependency and extension requirements, and the supported paths that may contradict them. It applies normal finding admission to proven contradictions and records the compatibility-sensitive paths, seams, assumptions, and evidence dependencies that release must evaluate.

The audit also decides which existing compatibility rows remain current and which are invalidated. It does not execute the final release matrix, synchronize release runners, normalize a release checklist, or decide release readiness.

## Proportional invalidation

Reconsider only rows affected by a change to:

- runtime or host-platform/framework constraints;
- dependency requirements, lock state, or resolution;
- runtime syntax or version-sensitive APIs;
- required extensions;
- bootstrap or registration;
- serialization, reflection, or process behavior;
- filesystem or error semantics;
- database drivers;
- compatibility runners or smoke tests; or
- a previously accepted compatibility assumption.

Documentation-only, localization-only, metadata-only, style-only, and unrelated behavioral changes do not automatically invalidate every runtime row. Database/backend evidence is invalidated only when its dependency or relevant behavior changes. Do not require a runtime-by-host-platform-by-database Cartesian matrix without a demonstrated dependency between those dimensions.

## Evidence reuse

Reuse is a positive decision, not the absence of a rerun. For documentation, localization, or metadata-only changes, record explicit proof that runtime source, dependency requirements and resolution, runtime and host-platform constraints, required extensions, and compatibility tooling are unchanged. Reuse only the exact unaffected rows and retain their candidate/evidence identities.

When a compatibility-sensitive change occurs, name the affected rows and reason. Preserve every row whose inputs and assumptions remain unchanged.

## Release handoff

The handoff names:

- declared constraints and public claims;
- applicable runtime rows and their roles;
- the separate supported host-platform/framework floor;
- database/backend and manual/live rows when applicable;
- invalidated and reusable evidence with reasons;
- compatibility-sensitive paths, seams, and assumptions;
- canonical-runner and meaningful-smoke requirements; and
- the exact post-merge or release-candidate checkpoint where final execution is required.

A pre-merge audit may close for its declared snapshot with this post-merge handoff. It must not normalize a release record prematurely or demand another unrestricted package audit. `audit-final` and `release-ready` remain independent.
