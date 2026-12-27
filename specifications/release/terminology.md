# Terminology

## Authority and transitions

**Release authority record**

The immutable capability freezing mode, baseline, exact candidate intent, release-owned writable scope, typed selectors, permitted actions, evidence, and stop conditions before writer execution. It is external to the writer and may be issued by an owner or system, including the main validator in a distinct pre-write authority capacity. Material expansion requires a new record, baseline, and checkpoint.

**Release writer**

A separate writable session limited to frozen release-owned metadata, manifests, checklists, and generated outputs produced through authorized bounded tools. It cannot self-authorize, self-validate, or change runtime/product behavior, documentation content, localization content, support policy, schema behavior, shared infrastructure, or product voice unless separately authorized by their owning workflow.

**Main validator**

The qualified human or automated system that independently validates the actual transition, exact candidate, artifacts, gates, dependent claims, exclusions, and blockers. It may issue pre-write authority in a distinct earlier capacity, but it is not the writer.

**Owning trigger transition**

The supplied `S0` to `S1` product, dependency, documentation, localization, or policy change with its own authority and provenance. Release consumes it read-only to invalidate exact dependencies.

**Release correction transition**

The separate `S1` to `S2` release-owned change under new authority anchored to `S1`. Product/runtime, documentation, localization, policy, and other owning paths are denied.

**Release execution plan**

The immutable adopter/run declaration that orders every expected post-candidate
transition and binds its mechanism or adapter, assignment, authority envelope,
paths/actions, approvals, identity transformation, checks, invalidation, artifact
or publication relationship, recovery behavior, and next action. A mechanism is
evidence and never authority.

**Release-chain transition**

One observed generated, adjusted, integrated, referenced, artifact, or publication
step whose before/after identities and exact authority are reconciled against the
release execution plan. Undeclared transitions stop closed.

**Distribution channel**

An adopter-declared route or destination through which an artifact, package,
metadata set, deployment, or other release result may be published. Generic PCW
defines no built-in channel, provider, registry, marketplace, forge, or required
cardinality.

**Selected publication target set**

The exact channel IDs explicitly chosen by the owner for one publication
operation, with selection/deferral authority, dependencies, order,
target-specific requirements, and completion conditions. It is neither inferred
from a generic release request nor expanded by a coordinator, provider, or
automation.

**Unselected applicable channel obligation**

The preserved lifecycle, positioning, metadata, artifact, validation,
submission, or publication work for an applicable declared channel outside the
current selected target set. It does not block an independent selected target,
cannot become N/A or published by implication, and requires a later
owner-started operation before publication.

**Advanced-state recovery**

Read-only reconstruction performed when current repository or publication state
has advanced beyond the accepted candidate. It locates the candidate, verifies
every later declared transition, reuses or revalidates evidence proportionally,
and reconciles durable records without relying on chat history.

## Candidate and artifact terms

**Release profile**

The adopter-owned declaration of repositories, providers, release types, package and artifact formats, version policy, channels, support environments, dependency model, build/toolchain rules, content policy, signing or attestation expectations, external claims, evidence, and blocker policy.

**Candidate source identity**

The immutable pre-build identity of the exact source/result snapshot, candidate/version/channel intent, release-profile digest, dependency resolution or lock digest, toolchain/build profile, package-content policy, independently frozen support/compatibility requirement-profile digest, and required input claims. Completed compatibility and scenario matrices are downstream results and do not form this identity. Artifacts derive from this identity.

**Release candidate identity**

The final compound identity assembled only after build from a canonical envelope containing one-way digests of the unchanged candidate source identity, complete artifact and package-content inventories, completed result matrices, and post-build evidence bindings. The canonical preimage excludes its own identity and every later lifecycle, revalidation, publication, and post-publication record. No mutable name or semantic version string substitutes for it.

**Candidate source manifest**

The complete normalized inventory of source inputs and declared repository state from which the candidate is built.

**Artifact inventory**

The complete list of output artifacts with format, size, byte digest, build derivation reference, package-content result, and verification status.

**Artifact current**

The claim that every required artifact was demonstrably derived from the exact frozen candidate source identity and verified after build without source-candidate mutation. Repository transition acceptance alone cannot establish it.

**Effective floor**

The lowest supported version or environment constraint actually imposed by declared direct requirements, transitive resolution, optional or peer relationships, platform constraints, channel policy, and demonstrated behavior. It is distinct from both a manifest's declared direct floor and the version selected in one lock or test run.

## Lifecycle states

**HOLD**

A blocking unresolved conflict, missing authority, missing evidence, unsafe ambiguity, unsupported promise, or policy decision. HOLD is not silently converted to N/A or deferred.

**Release ready**

Binary `release-ready: true` for one exact candidate, declared release type,
selected target set, operation scope, profile digest, target artifacts, and
evidence after independent validation. A narrow true claim never implies
readiness for another channel, environment, package, or release type. When more
than one applicable channel exists or broader meaning is possible, an
unqualified success is invalid.

**Publication authorized**

A separate capability permitting named publication actions. Readiness does not grant it.

**Published**

A separately evidenced state showing declared artifacts or metadata reached named destinations. It is not inferred from readiness or publication authorization.

**Post-publication verified**

A separately evidenced state showing the published result was checked against declared identities and scenarios. It does not rewrite the historical readiness result.

**Eligible for release revalidation**

The kernel accepted a declared repository transition. It does not establish readiness, authentic provenance, artifact derivation, publication authorization, signing, tagging, pushing, deployment, or product correctness.
