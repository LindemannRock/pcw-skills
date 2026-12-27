# Authority and Scope Standard

## Immutable authority

Before writable work, an owner/system or main validator acting in a distinct pre-write capacity freezes an authority record with:

- ID, issuer capacity, immutable checkpoint, baseline snapshot, and repository state;
- target and finite source-message/key, call-site, schema, locale, resource, ownership, policy, and analyzer scope;
- adoption/profile digest and declared authority order;
- typed allowed and denied path selectors, exact writable paths, and allowed actions;
- permitted candidate classes and IDs or a bounded correction class;
- required structural evidence and independent semantic evidence;
- explicit exclusions, unrelated work, budgets, stop conditions, and partial language; and
- separate authorities for source, shared policy/resources, network, publication, stage, commit, and release.

Authority is a capability external to writer execution, not necessarily to the validator identity. Role declarations do not authenticate identity or provenance, and this workflow is an accountability layer rather than tool containment. The writer is separate and cannot issue, change, expand, or validate its own authority. Neither writer nor validator may retroactively expand a started run. Material expansion requires a new record, baseline, and checkpoint.

## Modes

| Mode | Writable scope | Required boundary |
|---|---|---|
| Bootstrap | Finite declared locale resources and authorized proposed metadata | No unsupported source meaning, implicit locale expansion, or source/policy edit |
| Review-repair | Source-verified local fixes in existing authorized locale resources | Every candidate classified first; HOLD ambiguous or policy-bound items |
| Authorized-update | Bounded authorized class of locale-only corrections | No source, product, shared-owner, voice, policy, ownership, or analyzer expansion |
| Change-triggered | Separate localization-only `S1` to `S2` correction when required | Owning `S0` to `S1` trigger is supplied read-only with separate authority/provenance |
| Read-only audit | Inventories, matrices, candidates, and candidate currentness assessment if record writes are explicitly allowed | No resource, source, authority, policy, or lifecycle edit; reports are not apply lists |

## Default writer denials

The writer must be denied:

- source/product message, code, schema, and specification roots;
- authority and canonical lifecycle records;
- shared-owned resources outside the declared domain;
- terminology, convention, voice, ownership, or policy records unless a specific separate decision permits a proposed non-canonical record;
- generated sources and unrelated locales/resources;
- repository publication, deployment, release, staging, and commit actions; and
- network access unless separately bounded and authorized.

## Mandatory expansion stop

Stop before editing when work requires a source correction, new or changed key contract, product-voice choice, shared terminology/convention, shared-resource owner decision, authority conflict resolution, new required locale, ownership transfer, analyzer-boundary claim expansion, cross-project sweep, network service, publication, or commit. Return evidence and the smallest renewed authority needed.

Routine candidates need no per-item approval only when source/context proof places them inside the frozen source-verified local-fix class, paths, locales, resources, ownership, and policy.
