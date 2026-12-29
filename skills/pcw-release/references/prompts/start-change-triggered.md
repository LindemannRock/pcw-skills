# Start Change-Triggered Release Maintenance

Use two separately authorized transitions.

1. Acquire the complete owning `S0` to `S1` product, dependency, documentation, localization, or policy trigger with supplied authority and provenance.
2. Consume it read-only and invalidate exact release dependencies. Missing or unverified provenance yields stale, indeterminate, or partial state.
3. If release-owned correction is needed, issue a new immutable release-only authority anchored to `S1`. Deny owning product/runtime, docs, localization, policy, shared infrastructure, authority, and lifecycle paths.
4. Delegate the separate writer for `S1` to `S2`, then prove upstream truth unchanged during that transition.
5. If no correction is needed, revalidate at `S1` or use a coherent empty `S1` to `S1` transition. Do not invent a change.
6. Freeze/build/verify the final candidate only after transition validation.

Do not combine `S0` to `S2` under release-only authority or let release orchestration close an upstream claim.
