# Version Resolution and API Consistency

## Explicit strategy authority

The adoption profile names one version strategy, adapter identity/version, and component or package selection. Repository discovery may record likely mechanisms, but every absent, ambiguous, conflicting, or merely likely observation remains `HOLD` until the adopter supplies that selection. Discovery never becomes authority by confidence, precedence, or convention.

Manual and custom strategies remain valid when they implement the same provider-neutral resolution contract and provide their declared evidence. A mechanism name does not grant authority and does not prove a version.

## Candidate-bound resolution

A resolution binds the current released version and exact release boundary; candidate snapshot, head/tree/working state; complete ordered commit range and canonical digest; mechanism configuration and manifest byte digests; component mapping; configured version behavior; breaking-change inputs; explicit override; compatibility policy; and mechanism-result evidence.

Committed local changes belong to the candidate even when no remote has observed them. Relevant uncommitted changes without governed classification or explicit version intent stop at `HOLD`. Working-tree evidence must use the adopter's hardened repository observation contract rather than a weaker mechanism-specific status scan, and the mechanism-specific candidate HEAD/tree must cross-bind exactly to that observation. Hidden index state, unmerged state, unsafe entries, unstable capture, or conflicting observations fail closed before version projection. The policy that selects relevant working-tree paths is itself a canonical bound input; invalid selector shapes are rejected and any selector-set change invalidates the retained result. The adapter must use the selected mechanism's official pinned behavior or state and enforce a narrower evidence-consuming boundary. An approximation must not be labelled compatible with that mechanism.

`projected` means the selected mechanism evaluated the current local candidate and configuration. `authoritative` requires a governed generated candidate/result with separately bound evidence. A projection must never be described as authoritative.

## First-release annotation consistency

An adopter-specific profile may map public API annotations to the exact version in which each API will first be released. It compares release-boundary state with candidate state, evaluates newly introduced APIs and candidate-changed annotations, and leaves unchanged historical annotations outside rewrite scope. Applicable source, public documentation, test, and support selectors and syntax are explicit adopter policy. A documentation heading alone is not evidence of a public API; a bounded line-oriented profile requires an explicit stable API marker or caller-supplied API inventory and fails closed when applicability or symbol identity cannot be determined.

The result records missing, malformed, matching, mismatching, and unsupported annotations/declarations separately and binds them to the candidate, range, strategy/configuration, release boundary, policy, and resolved-version record. A mismatch or unsupported applicable syntax is `HOLD`. The workflow may present owner options such as changing release intent, supplying an authorized explicit override, or changing the annotation under compatibility policy, but it never chooses or bulk-rewrites.

## Proportional invalidation

Invalidate the resolution and dependent annotation result when a bound candidate head/tree/working state, commit membership/order/message classification, release boundary/current version, mechanism config/manifest, component mapping, override, version/compatibility policy, applicable selector/annotation, or authoritative generated result changes. Currentness compares the exact dependency-kind set: a missing, changed, or newly added kind is stale; ordering alone is irrelevant and duplicates are invalid. Record the exact changed dependency kinds and reacquire only the affected evidence.
