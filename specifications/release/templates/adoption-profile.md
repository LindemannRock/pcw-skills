# Release Adoption Profile

## Identity

- Profile ID:
- Version:
- Digest:
- Owner:
- Governing policy references:

## Repository and ownership map

| Domain | Repository/provider | Owned paths or records | Read authority | Write authority | Publication authority |
|---|---|---|---|---|---|
| Product/runtime | | | | separate | separate |
| Release metadata | | | | | separate |
| Documentation | | | | separate | separate |
| Localization | | | | separate | separate |
| Distribution/listing | | | | | separate |
| Workflow/lifecycle | | | | separate from writer | separate |

## Release types and channels

| Release type | Version intent | Candidate policy | Allowed channels | Required gate profile | Additional constraints |
|---|---|---|---|---|---|
| Report-only audit | | | | | read-only |
| Package release | | | | | |
| Prerelease/RC | | | | | |
| First-public distribution | | | | | |
| Metadata-only update | | | | | metadata-owned scope only |
| Post-publication verification/reproduction | | | | | read-only/isolated |

## Distribution channels and staged operations

| Channel ID | Description | Applicability authority/evidence | Lifecycle vocabulary | Artifacts/metadata | Dependencies | Actor/adapter | Publication authority |
|---|---|---|---|---|---|---|---|
| | | | | | independent / prerequisite / dependent | | separate |

- Zero-channel policy:
- Owner target-selection and explicit-deferral authority:
- Selected-target ordering or simultaneous policy:
- Unselected applicable obligation-retention rule:
- Per-target readiness and completion rule:
- Later-operation selection and evidence-reuse rule:
- Undeclared-target rejection rule:

## Release classification and positioning

- Package/release intent vocabulary and evidence:
- Distribution channels and applicability evidence sources:
- Exact `not-applicable` reasons permitted by policy:
- Publication-status vocabulary for each applicable channel:
- Governing-scope mapping:
- Unknown/contradictory classification blocker and resolver:
- Positioning record path when applicable:
- Owner-controlled positioning decisions:
- Positioning-writer allowed paths and denied lifecycle/readiness paths:
- Component status mapping:

## Candidate identity policy

- Snapshot identity scheme:
- Version policy:
- Explicit version strategy selection ID:
- Adapter identity/version and component/package selection:
- Discovery observation path and unresolved/HOLD rule:
- Official-mechanism or narrower evidence boundary:
- Projected versus authoritative generated-result policy:
- Relevant uncommitted-change HOLD policy:
- First-release annotation selectors, syntax, and test/support applicability:
- Version/API conflict resolver and no-auto-rewrite rule:
- Dependency resolution/lock digest policy:
- Toolchain/build profile identity:
- Artifact byte-digest policy:
- Package-content policy:
- Support/compatibility requirement-profile digest:
- Evidence retention/binding:

## Dependency and support model

- Direct dependency policy:
- Transitive effective-floor method:
- Optional/peer dependency policy:
- Platform/environment floors:
- Channel constraints:
- Reproducible resolution method:
- Security/license policy:
- Historical reproduction isolation policy:

## Build and artifact model

- Package/artifact formats:
- Generated versus authored boundaries:
- Determinism requirement and allowed variation:
- Build plan authority:
- Source-to-artifact derivation proof:
- Package allow/deny rules:
- Signing/attestation policy and external owner:

## Compatibility and scenario model

- Runtime dimensions:
- Operating environments:
- Data/storage services:
- Host platforms/frameworks:
- Architectures:
- Install channels:
- Required install/upgrade/migration/rollback/restore/downgrade/uninstall scenarios:
- Required runtime/manual scenarios:
- Canonical quality runtime and gates:
- Exact-candidate runtime rows and row roles:
- Separate supported host-platform/framework floor:
- Canonical runner/package runner currentness mapping:
- Meaningful package-smoke contract:
- Per-row invalidators and reuse proof:

## Durable record and candidate binding model

- Release-preparation record and reconciliation rule:
- Audit record and conditional reconciliation rule:
- Documentation record and conditional reconciliation rule:
- Localization record and conditional reconciliation rule:
- Pre-commit candidate identity adapter:
- Post-commit discovery/equivalence adapter:
- Owner continuation phrase or event:
- Durable recovery source and exactly-one-next-action rule:

## Release execution and advanced-recovery model

- Release execution plan location and digest policy:
- Release mechanism or adapter identities:
- Integration strategies and identity transformations:
- Publication mechanisms:
- Declared channels and target IDs:
- Selected-target and unselected-obligation fields:
- Target dependencies and adopter-declared order:
- Target-specific actors, adapters, artifacts, and metadata:
- Actor/automation assignments and authority-envelope retention:
- Expected ordered transition types:
- Generated release-owned path selectors:
- Allowed metadata transformations:
- Manual adjustment boundaries:
- Required owner approvals:
- Expected branch/reference relationships:
- Immutable-reference policy:
- Artifact identity and package/export requirements:
- Registry/publication evidence:
- Transition checks and downstream invalidation:
- Failure/cancellation/restart behavior:
- Advanced-state recovery adapter and exactly-one-next-action rule:

## Dependent claims

- Product/security/policy owners:
- Documentation checkpoint contract:
- Localization checkpoint contract:
- Migration/schema contract:
- Listing/distribution metadata contract:

## Evidence, safety, and lifecycle

- Executable-plan policy:
- Environment/network boundary:
- Timeout/output bounds:
- Cleanup ownership:
- Sensitive-data policy:
- Runner-failure policy:
- N/A/deferred/HOLD blocking policy:
- Readiness owner:
- Positioning owner:
- Positioning writer:
- Publication authorization owner:
- Post-publication verification owner:
