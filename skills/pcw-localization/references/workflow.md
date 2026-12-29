# Localization Workflow

This workflow governs localization without allowing a writer, scan, or passing check to certify its own output. Read [terminology.md](terminology.md) and every file under [standards/](standards/authority-and-scope.md) before starting.

## Select applicable criteria

Start with the project's adopted requirements and applicable platform obligations. For each surface, record the source, version and criterion ID where available, applicability and reason, expected behavior, evidence and recheck trigger. Distinguish required checks from proposed guidance. Report missing or conflicting requirements as unresolved and identify the decision needed. Explain exclusions. Never infer compliance from this workflow or a passing example.

Identify supported locales, message format, fallback chain and runtime data version. Where language tags are required, check [BCP 47 language tags](https://www.rfc-editor.org/rfc/rfc5646) and map them to actual framework identifiers. Test resolved resources, missing keys and fallback. Verify placeholder names and types against call sites. For CLDR-based runtimes, use the applicable [Unicode LDML](https://www.unicode.org/reports/tr35/tr35.html) and [number and plural rules](https://www.unicode.org/reports/tr35/tr35-numbers.html) for that version. Exercise representative quantities for each relevant category, including fractions where supported. Check rendering, direction and truncation on actual surfaces. Require contextual language review for meaning and terminology. Reopen affected checks on message, caller, fallback, runtime or glossary changes.

## 1. Invariants

1. Every run has an immutable pre-write authority, exact baseline, one mode, finite resource/locale scope, typed selectors, explicit exclusions, evidence requirements, and stop conditions.
2. Authority is external to writer execution. An owner/system or main validator in a distinct pre-write capacity may issue it; the separate writer cannot self-authorize, self-validate, or expand it retroactively.
3. Authoritative source messages, supported call sites, schemas, specifications, and locked decisions are declared in configurable context-sensitive order. Existing translations and peers are witnesses.
4. Every candidate is classified before an edit. Hypothesis reports are not apply lists.
5. Source, product, shared-owned out-of-scope, authority, and canonical lifecycle paths are denied to the writer.
6. Structural facts and semantic claims have separate evidence.
7. Required independent semantic review may be performed by a qualified human or automated system; independence, capability, context, and retained evidence matter.
8. Locale status is configurable and explicit. Counts do not prove parity or quality.
9. Currentness is binary for an exact declared scope and snapshots. Narrow currentness never implies global completion.
10. Kernel acceptance means eligibility for revalidation only.
11. Runner failure creates no check evidence record and remains distinct from an ordinary failed check.
12. Network, policy approval, source edits, publication, staging, commit, release, and distribution require separate authority.

## 2. Freeze the run

Create the [lifecycle record](templates/lifecycle-record.md) and freeze:

- authority ID, issuer capacity, immutable checkpoint, baseline snapshot, and expected repository state;
- mode: bootstrap, review-repair, authorized-update, change-triggered, or read-only audit;
- adoption/profile digest and exact source, locale, resource, key/message, call-site, ownership, and analyzer scope;
- typed allowed and denied selectors, exact allowed paths, and allowed actions;
- candidate classes permitted for correction;
- structural and independent semantic evidence IDs;
- blockers, exclusions, unrelated changes, resource budget, and stop conditions; and
- separate source, policy, shared-resource, network, publication, and commit authorities.

If truth ownership, authority order, locale role, resource ownership, or analyzer boundaries are unresolved, stop before writing.

## 3. Apply the selected mode

### Bootstrap

Create the finite declared locale resource set from authoritative inputs. Freeze key identities, source references, locale/resource ownership, schema, placeholder/token/plural rules, policy profile, and semantic-review obligations before writing. Do not invent unsupported source meaning or silently expand required locales.

### Review and repair

Inventory an existing set, classify every candidate, and repair only source-verified local fixes inside the frozen paths and policy. Record context-allowed differences without normalizing them. HOLD anything needing source verification or policy/authority.

### Authorized update

Apply a bounded pre-approved class of locale-only corrections. No per-item approval is needed for candidates proven inside that class, but source, shared-policy, product-voice, ownership, convention, locale-set, or analyzer expansion stops for new authority.

### Change-triggered maintenance

Use two separately authorized transitions:

1. Acquire the complete owning `S0` to `S1` product/source/policy trigger with its supplied authority and provenance. Consume it read-only and invalidate exact localization dependencies. Localization does not invent, authorize, or rewrite this transition.
2. If correction is required, issue a new localization-only authority anchored exactly to `S1`. It denies source/product paths and permits only declared locale resources and proposed localization metadata for a separate `S1` to `S2` writer transition.
3. Revalidate final currentness at `S2`, proving authoritative truth remained unchanged during `S1` to `S2`.

If no correction is needed, revalidate at `S1`. Tooling that requires a transition may use a coherent empty `S1` to `S1` manifest; it must never invent a change. Missing or unverified trigger authority/provenance yields stale, indeterminate, or partial status, never fabricated acceptance.

### Read-only audit

Run bounded coverage, parity, drift, rejected-form, orphan, or checkpoint analysis without editing product, locale, policy, authority, lifecycle, or generated resources. Reports are candidates or structural observations. Any lifecycle advancement still requires independent validation; any correction requires a separate writer authority.

## 4. Inventory truth and resources

Use the [authoritative message and call-site inventory](templates/authoritative-message-callsite-inventory.tsv) and [locale/resource inventory](templates/locale-resource-inventory.tsv).

For every message or contract record stable ID, authoritative text/meaning/context, owner, call-site/schema/specification references, dynamic lookup exposure, placeholders/tokens/plural shape, policy dependencies, supported variants, and path dependency selectors. For every locale resource record locale state, ownership domain, format, authored/generated state, source mapping, schema/policy profile, and review state.

Do not infer completeness from one resource file, one call-site search, one count, or an existing translation.

## 5. Establish authority ordering and context

Apply [truth-and-candidates.md](standards/truth-and-candidates.md). For each message, use the adoption profile's explicit authority order and context selection. Record conflicts rather than choosing the most convenient witness.

Locked terminology or policy decisions govern only their declared contexts and ownership domain. A peer can suggest a convention, but cannot create one. A translation can be locally plausible yet remain unverified when source meaning or usage context is missing.

## 6. Build coverage and parity

Use [coverage-parity-matrix.tsv](templates/coverage-parity-matrix.tsv). For every required message/locale/resource relationship record:

- exact key identity and source references;
- locale state and ownership;
- resource presence and schema/section/order state;
- normalized duplicate policy result;
- placeholder, token, markup, escaping, and plural/message-syntax result;
- analyzer-bounded caller coverage;
- semantic meaning, terminology, register, voice, and audience evidence;
- dependency selectors; and
- current, failed, stale, unchecked, blocked, partial, intentionally excluded, or not-applicable state with reason.

Optional and intentionally excluded locales remain visible and never inflate required-locale completion.

## 7. Generate and classify candidates

Drift, rejected-form, parity, orphan, peer, and terminology scans create hypothesis rows in [candidate-findings-hold-ledger.md](templates/candidate-findings-hold-ledger.md). Before editing, classify each candidate as exactly one of:

- source-verified local fix;
- context-allowed difference;
- needs source verification; or
- needs policy or authority decision.

Only the first class may be changed inside an existing bounded writer authority. Context-allowed differences are retained with evidence. The other two classes HOLD.

An orphan deletion is a source-verified local fix only after zero supported callers is proved across the declared analyzer boundary, including every declared dynamic lookup mechanism, generated map, alias, fallback, and ownership seam. Otherwise it remains needs source verification.

## 8. Freeze and delegate the writer handoff

The authority issuer completes and freezes the authority section of [authorized-writer-handoff.md](templates/authorized-writer-handoff.md) before a separate writer starts. The record includes exact target, baseline, source snapshot, profile digest, locales, resources, keys/messages, call sites, permitted candidate IDs/classes, allowed and denied selectors, actions, required evidence, semantic-review requests, preserved changes, and stop conditions.

The writer reconfirms the baseline and does not alter the authority portion. A material expansion creates a new authority record, baseline, and checkpoint.

## 9. Run the writer session

The writer:

1. preserves unrelated work and verifies the finite writable boundary;
2. reads source truth and locked policy without editing them;
3. changes only authorized locale resources; every authorized public/candidate resource change must be complete before the result snapshot is captured;
4. preserves keys, placeholders, tokens, plural syntax, escaping, ownership, and context unless the frozen correction explicitly governs them;
5. records candidate, inventory, matrix, ledger, and lifecycle deltas only as proposals in its return rather than changing canonical records or disposition;
6. runs bounded structural checks and requests required independent semantic review;
7. cleans every owned temporary resource and process; and
8. captures the exact result snapshot only after candidate resources are complete and returns a handoff without self-certifying currentness.

The writer does not stage, commit, publish, deploy, release, call a network service, or edit product/source, authority, policy, shared-owned out-of-scope, or canonical lifecycle records without separate authority.

## 10. Plan evidence honestly

Use [semantic-structural-verification-matrix.tsv](templates/semantic-structural-verification-matrix.tsv) and [evidence-and-safety.md](standards/evidence-and-safety.md).

Automated evidence may establish bounded structural facts such as parsability, exact key sets and identities, normalized duplicate policy, order/section/schema conformance, placeholder/token/plural preservation, link/asset integrity, and declared static call-site coverage. It cannot alone establish linguistic correctness, terminology in context, register, product voice, audience usefulness, or completeness outside the analyzer boundary.

Executable evidence plans are externally supplied, bounded, and hash-pinned where supported. Records bind to the exact result snapshot. A check that exits ordinarily nonzero creates failed evidence. A runner that cannot launch, times out, overflows, is interrupted, observes mutation, or cannot guarantee cleanup creates no evidence record.

## 11. Map transitions to the kernel

An ordinary locale-only update evaluates its writer transition directly with exact baseline/result snapshots, complete change manifest, typed allowed/denied selectors, allowed actions, required result-bound evidence IDs, and baseline dependency claims.

For change-triggered maintenance, evaluate two different records:

- `S0` to `S1`: the owning trigger with its own supplied authority/provenance. Localization claims consume it read-only for invalidation.
- `S1` to `S2`: a new `S1`-bound localization writer authorization that denies source/product paths and permits only declared locale/resources/metadata.

Never evaluate `S0` to `S2` under the source-denied localization authority. The main validator proves source truth unchanged in `S1` to `S2` and anchors final currentness at `S2`.

Claims may represent a message/locale translation, locale coverage, resource structure, placeholder/plural safety, terminology/policy review, analyzer-bounded caller coverage, ownership seam, or lifecycle currentness. Exact dependency matches invalidate affected claims; coherent unaffected claims may carry.

Kernel `accept` means only `eligible-for-independent-localization-revalidation: true`. It cannot establish linguistic quality, lifecycle currentness, policy approval, authority authenticity, provenance authenticity, or publication permission. Version-1 evidence and evaluation artifacts remain unkeyed and unlinked.

## 12. Independent revalidation

The main validator uses [revalidation-report.md](templates/revalidation-report.md) and independently verifies:

- the complete ordinary transition, or both the supplied `S0` to `S1` trigger and separate `S1` to `S2` correction;
- immutable authority, actual changed paths, denied-source preservation, and unrelated work;
- exact source and result snapshots, locale/policy profile digest, ownership, and analyzer boundary;
- candidate classifications and every edit's source/context proof;
- required structural results at the result snapshot;
- independently retained semantic evidence from a qualified human or automated system;
- exact key identity, duplicates, placeholders, tokens, plural/message syntax, sections/order/schema, and call-site mappings;
- locale states, intentional exclusions, blockers, partial and unchecked scope;
- orphan zero-caller proof including declared dynamic mechanisms;
- cleanup and privacy; and
- source truth unchanged during a correction transition.

The validator is non-writing for candidate locale resources. It does not repair rejected output, mutate it after validation, or accept post-validation candidate changes in the same revalidation session. It may update canonical internal lifecycle or coordination records only after accepting the exact result snapshot; rejected output returns through an exact newly frozen writer boundary.

## 13. Advance binary lifecycle state

Only independent validation may write:

```text
localization-current: true
result-snapshot: SNAPSHOT_ID
source-snapshot: SOURCE_SNAPSHOT_ID
locale-policy-profile-digest: DIGEST
analyzed-scope: EXACT_SCOPE
analyzer-boundary: EXACT_BOUNDARY
open-blockers: none
unchecked-required-scope: none
```

for the declared scope. Otherwise write `localization-current: false` with exact blockers, unchecked scope, and partial boundaries. A narrower true claim must identify itself and never imply repository-wide, product-wide, or all-locale completion.

## 14. Invalidate and maintain

Invalidate affected claims whenever their declared dependency changes, including a source key/value/call site/schema; locale value; terminology, convention, voice, or policy decision; shared-owned resource; required-locale profile; analyzer boundary; or ownership mapping.

Reopen only matched rows and dependent seams. Preserve unmatched claims only through coherent exact transitions. Missing provenance, incomplete manifests, uncertain dynamic coverage, or profile mismatch produces stale, indeterminate, blocked, or partial status rather than assumed currentness.

## 15. Partial and stopped work

At a budget, authority, access, truth, or analyzer boundary, stop safely and record completed rows, unchecked locales/messages/resources/callers/axes, blockers, HOLD candidates, and the exact next authority or evidence needed. Keep `localization-current: false` unless the lifecycle claim was explicitly narrowed before the run and every requirement inside that narrower scope passed.
