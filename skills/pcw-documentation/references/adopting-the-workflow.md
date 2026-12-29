# Adopting the Documentation Workflow

Adoption maps this portable package to a real documentation set without weakening authority, source-first truth, writer boundaries, independent validation, or binary currentness.

## 1. Map repositories and records

| Concept | Local value | Required note |
|---|---|---|
| Authoritative-source root(s) | | Owning repository and governing authority |
| Documentation root(s) | | Owning repository and generated/output boundaries |
| Navigation/manifest paths | | Shared dependants and ordering policy |
| Metadata paths | | Schema or validation authority |
| Shipped asset roots | | Media ownership and broken-link policy |
| Lifecycle record | | Canonical state owner and retention policy |
| Source inventory | | Stable location and update authority |
| Documentation inventory | | Stable location and update authority |
| Coverage map | | Stable source-unit and audience identifiers |
| Deferred-items record | | Governing decisions and revisit triggers |
| Page verification matrix | | Evidence retention and reviewer fields |

For nested repositories or separate documentation repositories, map ownership and commit authority independently. A parent repository must not absorb excluded nested content.

## 2. Declare authoritative source

List each accepted source kind and its authority:

| Source kind | Location or identifier | Governing authority | Generated? | Documentation obligations |
|---|---|---|---|---|
| Product behavior | | | | |
| Public interface/schema | | | | |
| Configuration/defaults | | | | |
| UI definitions | | | | |
| Product specification | | | | |

State which witnesses may aid discovery and what source is required to confirm them. Do not promote existing documentation to authority merely because no better source has yet been located; record the gap and stop condition.

## 3. Declare audiences and usefulness outcomes

Audience is a documentation property, not a market persona. Record only what is needed to determine content depth and usability.

| Audience ID | Prior knowledge | Supported tasks or understanding | Required prerequisites | Primary documentation homes |
|---|---|---|---|---|
| | | | | |

Avoid fictional demographics, motivations, or purchasing profiles.

## 4. Map completion policy

For each documentation family, record which axes are required and what independent evidence establishes them:

| Documentation family | Accuracy | Coverage | Usefulness | Integrity | Examples | Metadata | Illustration required? |
|---|---|---|---|---|---|---|---|
| | | | | | | | |

Define blocking policy for broken shipped media, required examples, metadata mismatch, and intentionally undocumented capabilities. Automated checks cannot be the only evidence for accuracy, coverage, or usefulness.

## 5. Map write authority

Identify who or what may freeze writer authority before delegation. This may be an owner/system or the same main validator that later revalidates, acting in a distinct pre-write authority capacity. The authority record must have an immutable checkpoint, remain external to the separate writer execution, and require a new record for material expansion after writing starts.

Create typed selectors for:

- allowed content pages;
- allowed navigation/manifest and metadata paths;
- allowed asset paths;
- denied authoritative-source roots;
- denied shared templates, generators, policy, localization, publishing, deployment, and unrelated roots; and
- allowed actions per mode.

Define bounded correction classes that can proceed without per-gap approval. Define expansion triggers for product voice, shared terminology, public contract, new audience, new page family, or infrastructure.

For change-triggered maintenance, map the owning product/source workflow that supplies the authorized and provenance-backed `S0` to `S1` trigger. Map the separate docs-only writer authority anchored to `S1` for any `S1` to `S2` correction. Do not combine those transitions or let documentation maintenance invent the trigger authority.

## 6. Map evidence and safety

| Evidence ID/category | Automated or independent review | Covered paths/rows | Pass criteria | Result-snapshot binding | Cleanup/resources |
|---|---|---|---|---|---|
| | | | | | |

Document:

- hash-pinned executable-plan ownership;
- command time/output limits;
- no-network default and any separately authorized exception;
- preview/export/browser profile ownership;
- process and descendant cleanup;
- secret/private-content redaction;
- protected repository-state comparison; and
- package-specific checks that cannot be generalized.

## 7. Map publication and commit boundaries

Identify separate authorities for:

- local content edits;
- generated output regeneration;
- documentation synchronization;
- preview deployment;
- public publication;
- staging and commit; and
- push or merge.

Documentation currentness does not imply permission for any of these actions.

## Adoption readiness checklist

- [ ] Authoritative source and witnesses are distinguished.
- [ ] Repository and nested-repository ownership is explicit.
- [ ] Audiences and usefulness outcomes are declared without invented personas.
- [ ] Source and documentation inventories have stable owners.
- [ ] Coverage, deferral, page verification, gap, lifecycle, handoff, and revalidation records have locations.
- [ ] All six completion axes have evidence rules.
- [ ] Illustration policy is separate from semantic currentness.
- [ ] Writer allowed/denied selectors and actions are frozen.
- [ ] Authority issuer/capacity and immutable pre-write checkpoint are explicit.
- [ ] Source is denied to writers by default.
- [ ] Change-triggered `S0` to `S1` provenance and separate `S1` to `S2` writer authority are mapped.
- [ ] Bounded correction classes and expansion stops are defined.
- [ ] Automated and independent review evidence are distinguished.
- [ ] Cleanup, privacy, network, publication, and commit boundaries are explicit.
- [ ] Licensing and distribution decisions for this package remain owner-controlled.
