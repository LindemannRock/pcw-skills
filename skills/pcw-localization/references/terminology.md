# Terminology

## Roles and transitions

**Localization authority record**
The immutable capability that freezes mode, baseline, locale/resource scope, typed path selectors, permitted actions, evidence, policy profile, analyzer boundary, and expansion stops before writer execution. It is external to the writer and may be issued by an owner or system, including the main validator in a distinct pre-write capacity. Material expansion requires a new record, baseline, and checkpoint.

**Localization writer**
A separate writable session limited to authorized locale resources and proposed workflow metadata. It cannot edit product/source truth, shared-owned resources outside its domain, authority, canonical lifecycle state, or its own acceptance status.

**Main validator**
The qualified human or automated system that independently evaluates the actual transition, structural evidence, semantic evidence, scope, exclusions, and remaining blockers. It may have issued authority earlier in a distinct pre-write capacity but cannot retroactively change it. It alone advances canonical localization lifecycle state.

**Trigger transition**
The owning product, source-message, schema, call-site, terminology, convention, policy, locale-profile, or shared-resource change from `S0` to `S1`. Localization consumes its supplied authority and provenance read-only to invalidate exact dependencies.

**Correction transition**
The separate localization-only change from `S1` to `S2`, governed by a new `S1`-bound authority that denies source/product paths. Final currentness at `S2` requires proof that source truth remained unchanged during this transition.

## Truth and evidence

**Authoritative truth input**
A declared source message, supported call site, schema, product specification, or locked terminology, convention, product-voice, ownership, or policy decision. The adoption profile records an explicit authority order and context rules for conflicts.

**Witness or hypothesis source**
Existing translations, peer implementations, prior reports, automated suggestions, and non-governing glossaries. They may identify a candidate but cannot establish the correction by themselves.

**Analyzer boundary**
The declared resource formats, static call forms, generated inputs, dynamic lookup mechanisms, excluded paths, and known blind spots that bound automated source-call-site and orphan claims.

**Structural fact**
A machine-verifiable result inside a declared boundary, such as parsability, exact key identity, duplicate policy, order or section conformance, schema validity, placeholder/token preservation, plural syntax, link/asset integrity, or statically analyzable call-site coverage.

**Semantic claim**
A contextual assertion about linguistic correctness, meaning, terminology, register, product voice, audience usefulness, or completeness beyond an analyzer boundary. It requires independently retained semantic evidence.

## Candidate classifications

**Source-verified local fix**
A correction whose source meaning, context, owning locale/resource, and applicable locked policy prove one local result inside existing authority.

**Context-allowed difference**
A difference justified by locale grammar, plural rules, context, resource ownership, or a governing decision. It is retained with evidence, not normalized as drift.

**Needs source verification**
A hypothesis lacking sufficient authoritative message, supported caller, schema, context, or ownership evidence. It remains on HOLD and is not edited.

**Needs policy or authority decision**
A candidate involving product voice, shared terminology, shared-owned resources, conflicting authorities, new convention, source correction, or boundary expansion. It remains on HOLD pending renewed authority.

## Locale and lifecycle states

**Required locale** must satisfy all applicable structural and semantic obligations in the claimed scope.

**Optional locale** may be included in a narrower claim but cannot silently become required or globally current.

**Intentionally excluded locale** has a governing reason and exact revisit trigger; exclusion is not coverage.

**Unchecked locale or scope** has no completed conclusion and must be named explicitly.

**Blocked locale or scope** cannot be evaluated because a named authority, truth, access, policy, or evidence dependency is missing.

**Partial** means a finite slice was verified while declared included scope remains unchecked, blocked, or incomplete.

**Localization current** is the binary `localization-current: true` claim for one exact result snapshot, source snapshot, locale/policy profile digest, analyzer boundary, and finite scope after independent revalidation shows no open blocker or unchecked required scope.

**Eligible for revalidation** means the kernel accepted the declared transition. It does not establish semantic quality, lifecycle currentness, authentic authority/provenance, or publication permission.
