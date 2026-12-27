# Start Change-Triggered Maintenance

Do not combine the owning trigger and localization correction.

1. Acquire and verify the complete `S0` to `S1` source/product/policy transition with its supplied owning authority and provenance.
2. Consume that transition read-only to invalidate exact message, locale, resource, terminology/policy, ownership, analyzer, coverage, semantic, and lifecycle dependencies.
3. If correction is needed, freeze a new localization-only authority exactly at `S1`. Deny source/product paths and permit only declared locale resources/proposed metadata for a separate `S1` to `S2` writer transition.
4. Delegate to a separate writer and require proof that source truth stayed unchanged during `S1` to `S2`.
5. If no correction is needed, revalidate at `S1`; optionally use only a coherent empty `S1` to `S1` record if tooling requires it.
6. If trigger authority/provenance is missing or unverified, report stale, indeterminate, or partial. Never fabricate acceptance or invent a change.

Final currentness remains an independent decision at `S1` or `S2` for the exact declared scope.
