# Completion and Invalidation Standard

## Binary currentness

The main validator may record `localization-current: true` only when all of these are exact and retained:

- result snapshot and source snapshot;
- locale/policy profile digest and authority-order version;
- finite message, locale, resource, ownership, and semantic scope;
- analyzer boundary and known blind spots;
- complete required-locale coverage/parity rows;
- passing required structural evidence bound to the result snapshot;
- current independent semantic evidence for every required semantic row;
- resolved candidate/HOLD ledger and intentional-exclusion/deferred ledger;
- no open blocker and no unchecked required scope; and
- source truth unchanged during any `S1` to `S2` correction.

Any failure, stale evidence, unknown required row, unresolved authority conflict, unsupported required caller boundary, or open blocker makes the binary value false for that declared scope. Partial work is reported separately and never restated as current.

The result snapshot is captured only after every authorized candidate locale-resource change is complete. Independent validation is non-writing for candidate resources. Canonical internal lifecycle or coordination records may be updated after acceptance, but candidate resource mutation after validation requires a new result snapshot and revalidation.

## Claim dependencies

Claims name exact dependency selectors for applicable:

- source key, source value, call sites, schemas, and specifications;
- locale value/resource and message identity;
- terminology, register, convention, product-voice, and policy decisions;
- shared-owned resources and ownership maps;
- locale requirements, fallback/variant policy, and profile records;
- analyzer implementation/boundary and dynamic lookup declarations;
- structural evidence plans and independent semantic evidence; and
- coverage, candidate, deferral, and lifecycle records.

Any dependent change invalidates the affected claim until revalidation. Unaffected claims may carry only through a coherent complete transition whose endpoints and dependencies are known.

## Two-transition invalidation

For change-triggered work:

1. Evaluate the owning `S0` to `S1` trigger using its supplied authority/provenance and invalidate localization claims read-only.
2. If correction is needed, issue a new localization-only, source-denied authority at `S1` and evaluate only `S1` to `S2`.
3. Prove source truth unchanged from `S1` through `S2` and revalidate at `S2`.
4. If no correction is required, revalidate at `S1` or optionally evaluate a coherent empty `S1` to `S1` transition.

Missing or unverified trigger authority/provenance yields stale, indeterminate, or partial results. It cannot be repaired by fabricating a localization authorization over `S0` to `S2`.

## Invalidation events

At minimum, invalidate matched claims after changes to source keys/values/call sites/schemas/specifications, locale values/resources, terminology/convention/voice/policy, shared resources, ownership, required or optional locale profile, fallback/variant rules, analyzer boundary, or required evidence contract.

Dates, branch names, version labels, matching counts, and prior certificates do not preserve currentness across a dependent change.
