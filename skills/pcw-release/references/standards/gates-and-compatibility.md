# Gates and Compatibility

## Gate profile

The adoption profile maps each release type and declared target to required, optional, not-applicable, or forbidden gates. Required gates cannot be downgraded during writer execution.

At minimum decide explicitly whether each of these applies:

- repository-state cleanliness or declared preserved changes;
- build determinism, generated assets, artifact bytes, and package contents;
- version, changelog, release-note, dependency, support, migration, docs/localization, edition/feature, listing, and distribution consistency;
- quality, behavioral test, security, vulnerability, license, secret, and policy checks;
- fresh install and first-run behavior;
- supported upgrade and migration paths;
- rollback, restore, and downgrade policy and scenarios;
- uninstall and data-retention behavior;
- representative runtime and manual interactions;
- compatibility environments and architectures;
- publication-destination requirements without performing publication; and
- owned cleanup on every outcome.

N/A and deferred each require a concrete reason, accountable owner, scope, revisit trigger, and declared blocking effect. A required failed gate cannot be relabeled N/A.

Target gates are selected only after channel applicability and explicit owner
target selection. Each selected target has its own preparation, validation,
metadata, artifact, and publication requirements. An unselected applicable
channel retains those obligations for a later operation and does not block this
one unless adopter policy declares it a prerequisite. A simultaneous operation
is ready only when every selected target and inter-target dependency is ready and
separately publication-authorized. An adopter with no external channel records
that fact and is not forced to invent channel work. Unknown or contradictory
applicability blocks gate classification.

## Exact compatibility rows

Each row names exact runtime, operating environment, host platform/framework, data or storage service, architecture, install channel, dependency inputs, candidate/artifact digest, initial state, actions, expected result, actual result, evidence, and cleanup.

Success on the newest environment proves only that row. It cannot establish the declared minimum, upgrade from a prior supported version, rollback, restore, downgrade, uninstall, another architecture, another data service, another install channel, or every supported variant.

Keep six evidence layers distinct:

1. package constraints and public compatibility claims;
2. the adopter's canonical quality/runtime gates;
3. exact-candidate runtime install/bootstrap/smoke rows;
4. a separate supported host-platform/framework floor;
5. database or backend portability when applicable; and
6. manual or live evidence when applicable.

Every exact-candidate runtime row requires fresh dependency resolution or install, verification of the actual requested runtime, package or host bootstrap, meaningful package-specific smoke, and exact owned cleanup. A package with different constraints uses its actual applicable rows and records why.

Do not require a runtime-by-host-platform-by-database Cartesian product without demonstrated need. Historical insecure floors are isolated reproduction evidence only and never normal install authority.

Support for a higher runtime does not authorize changes to static-analysis packages, baselines, suppressions, ignores, configuration, or the adopter's canonical quality runtime. Static-analysis tooling remains governed by its owning platform/tooling authority.

## Canonical runner currentness and package smoke

An adopter may map a generic runner-currentness authority to a local canonical runner and package copy. Compare canonical/package bytes and digests before use. Missing, stale, unsafe, or unjustifiably forked required runner state blocks validation. Synchronization is a write and requires an approved authority envelope and the target's writable lease.

Package smoke is a separate package-owned contract. A missing meaningful smoke blocks install-mode release validation. A valid package-specific smoke must not be overwritten merely because it differs from a generic scaffold. Installation, enablement, or registration alone is not meaningful product behavior.

The adapter owns executable details, safe local-path installation, runtime verification, dependency-package setup, process/environment ownership, cleanup, and signal/failure precedence. The generic workflow does not embed a provider, shell runner, container system, or host-platform command.

## Lifecycle scenarios

Fresh install, upgrade, migration, rollback, restore, downgrade, uninstall, and data retention are separate scenarios. If a capability is unsupported, record the public policy and user-safe behavior instead of inventing a success case.

Migration/data-safety evidence identifies starting schema/data, operations, failure/interruption behavior, resulting state, backup/restore expectations, and residue. Automated success does not by itself prove an appropriate data-loss or rollback policy.

## Dynamic and manual boundaries

External services, propagation, platform behavior, browser or device interactions, and manual workflows are proved only for exact declared inputs and observation windows. Independent review may be a qualified human or automated system whose capabilities include the relevant interaction and semantic judgment.

Automated evidence alone cannot establish product correctness, support-policy appropriateness, release-note completeness, migration/data safety, audience clarity, or manual interaction outcomes beyond its declared capability.
