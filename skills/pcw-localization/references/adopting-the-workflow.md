# Adopting the Localization Workflow

Complete the [adoption profile](templates/adoption-profile.md) before a run. Adoption maps this package to real repositories and resources without making locale-count, format, analyzer, language, framework, or tool assumptions.

## 1. Declare ownership and records

Map source-message, call-site, schema, specification, locale-resource, shared-resource, generated-resource, workflow-record, and lifecycle-record ownership. For nested or separate repositories, identify each write and commit authority. A parent repository does not absorb excluded nested content.

## 2. Declare locale and resource profiles

Record:

- source locale or locales and their relationships;
- required, optional, and intentionally excluded locales;
- fallback and variant policy;
- resource formats, normalization, ordering, section, and duplicate rules;
- placeholder, token, markup, escaping, and plural/message syntax;
- generated versus authored resources and their owners; and
- locale-specific semantic-review qualifications and required evidence.

No fixed locale set is implied. A claim names its exact included locales and scope.

## 3. Freeze truth authority and context

Define a configurable authority order among product specifications, source messages, call sites, schemas, locked terminology/policy decisions, and other governed inputs. State how context selects among them and who resolves conflicts. Existing translations and peers remain witnesses.

Conflicting authorities, missing source support, product-voice questions, shared-resource changes, and new terminology/convention decisions must HOLD for renewed authority.

## 4. Declare analyzer boundary

List parsed resource formats, static call forms, aliases, generated maps, dynamic lookup mechanisms, excluded roots, and known blind spots. State which automated claims are sound inside that boundary. Dynamic calls outside supported analysis prevent a complete zero-caller or coverage claim.

## 5. Map authority and transitions

Identify who or what may freeze pre-write authority. It may be an owner/system or the same main validator that later revalidates, acting before delegation in a distinct capacity. The writer is separate, cannot self-authorize or self-validate, and cannot expand the frozen record.

For change-triggered work map:

- the owning workflow that supplies an authorized and provenance-backed `S0` to `S1` trigger; and
- a separate localization-only, source-denied writer authority anchored to `S1` for any `S1` to `S2` correction.

Never combine these transitions under localization writer authority.

## 6. Map evidence and completion

For each required locale/resource/semantic axis, identify structural evidence, independent semantic evidence, result-snapshot binding, reviewer qualification, retention, cleanup, and blocking policy. Matching counts alone never satisfy completion.

## 7. Keep outer authorities separate

Local editing authority does not authorize network access, source changes, policy decisions, shared-resource changes, generated output outside scope, staging, commit, publication, deployment, release, or distribution.

## Adoption readiness checklist

- [ ] Source and target locale roles and exact locale states are declared.
- [ ] Resource schemas, ownership domains, and generated boundaries are explicit.
- [ ] Truth authority ordering and context/conflict handling are frozen.
- [ ] Existing translations and peers are classified as witnesses.
- [ ] Analyzer support, dynamic lookup mechanisms, exclusions, and blind spots are named.
- [ ] Typed writer selectors deny product/source, authority, and lifecycle paths.
- [ ] Candidate classes and mandatory HOLD conditions are mapped.
- [ ] Structural and independent semantic evidence remain separate.
- [ ] Trigger and correction transitions have distinct authority records.
- [ ] Currentness claim scope, snapshots, profile digest, blockers, and unchecked-scope fields are owned.
- [ ] Cleanup, privacy, no-network core evaluation, and outer authority boundaries are explicit.
- [ ] Package license and standalone publication decisions remain owner-controlled.
