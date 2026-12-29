# Documentation Workflow

This workflow creates and maintains evidence-backed documentation without allowing a writer or automated check to declare its own work current. Read [terminology.md](terminology.md) and every file under [standards/](standards/authority-and-scope.md) before starting.

Tooling and adopter overlays may resolve the stable mode, operation, role, record-template, completion-axis, and status vocabulary from [contract.json](contract.json). The JSON record describes this workflow's topology; this document and the linked standards remain its normative behavioral authority.

## Select applicable criteria

Start with the project's adopted requirements and applicable platform obligations. For each surface, record the source, version and criterion ID where available, applicability and reason, expected behavior, evidence and recheck trigger. Distinguish required checks from proposed guidance. Report missing or conflicting requirements as unresolved and identify the decision needed. Explain exclusions. Never infer compliance from this workflow or a passing example.

Use the audience and task approach of [ISO/IEC/IEEE 26514:2022](https://www.iso.org/standard/77451.html). Identify who performs which task on what supported version. Trace prerequisites, steps, expected output and recovery instructions to the shipped behavior. Verify examples in the stated environment or mark them untested. Check links and navigation in the delivered format. For web content, map applicable [WCAG 2.2](https://www.w3.org/TR/WCAG22/) criteria such as 1.1.1 for text alternatives and 2.4.4 for link purpose. Recheck affected pages when commands, defaults, interfaces or rendering change.

## 1. Invariants

1. Every run has a frozen writer authority external to writer execution, an exact baseline snapshot, one mode, finite scope, explicit exclusions, and stop conditions. An owner/system or the main validator in a pre-write authority capacity may issue it before delegation.
2. Authoritative source is declared. Existing documentation is a witness, not sufficient truth.
3. Discovery and independent revalidation are read-only for authoritative source.
4. Source paths are denied to the documentation writer by default.
5. A writer edits only explicitly allowed documentation, metadata, and asset paths and actions.
6. A writer cannot change authority, canonical lifecycle disposition, deferral decisions, or its own acceptance state.
7. Initial authorization may cover a bounded correction class and path set; in-bound gaps do not require individual approval.
8. Material product-contract, audience, voice, shared-policy, information-architecture, or infrastructure expansion stops for renewed authority.
9. Accuracy, coverage, usefulness, integrity, examples, and metadata are separate axes.
10. Illustration status is separate unless explicitly required; broken shipped media remains blocking.
11. Automated evidence never proves semantic accuracy, coverage classification, or audience usefulness by itself.
12. The main validator independently reviews actual changes and alone advances lifecycle state.
13. Kernel acceptance means eligibility for revalidation, never documentation currentness or approval.
14. Runner failure is not a failed check and cannot create an evidence record.
15. Publication, synchronization, deployment, staging, commit, and push require separate authority.
16. Once writer work starts, authority cannot be retroactively changed or expanded; material change requires a new record and checkpoint, and the writer cannot self-authorize or self-validate.

## 2. Freeze authority, baseline, and mode

Create a [lifecycle record](templates/lifecycle-record.md) and record:

- authority ID and role;
- baseline content snapshot and repository state;
- one mode: review-only, authorized update, create, or change-triggered;
- finite source and documentation scope;
- declared audiences and completion axes;
- allowed and denied typed path selectors and allowed actions;
- required automated and independent semantic-review evidence IDs;
- explicit exclusions and unrelated work to preserve;
- budget, checkpoints, stop conditions, and partial language; and
- whether illustration work is required, optional, or excluded.

Use [authority-and-scope.md](standards/authority-and-scope.md). If source truth, repository ownership, or write boundaries are ambiguous, stop before discovery or editing.

Authority is a capability boundary rather than a required third-party persona. The same main session or system may freeze it before delegation and later independently validate the returned writer work, provided the writer execution remains separate and the frozen record is not altered retroactively. Publication and commit remain separate authority.

## 3. Apply the selected mode

### Review-only

Inventory and assess the declared documentation set. Record gaps, deferrals, invalidations, and a candidate current/not-current/partial assessment. Do not edit documentation, source, metadata, or assets or advance lifecycle state. Stop when the finite scope finishes, the budget is reached, a truth conflict requires authority, or required source is unavailable. Any lifecycle advancement still requires independent main validation.

### Authorized update

Review existing documentation and correct gaps within the authorized correction classes, path selectors, actions, audiences, and information architecture. Routine source-verified corrections inside that boundary proceed without per-gap approval. Stop before any material expansion.

### Create

Build the finite documentation inventory authorized for creation. Every page must have source obligations, audience, primary/supporting role, navigation/metadata home, verification requirements, and exclusions before writing begins. Do not invent behavior or expand the product contract to fill missing source.

### Change-triggered

Use two explicit transitions. First acquire the complete `S0` to `S1` trigger manifest, authority, and provenance from the owning source/product workflow. Consume that transition read-only to evaluate exact documentation dependency selectors and reopen only affected rows; this workflow cannot invent or approve the source change. If documentation correction is required, freeze a new source-denied writer authority anchored exactly to `S1` for a docs-only `S1` to `S2` transition. Validate currentness at `S2` and prove source truth was unchanged during writer work. Never combine `S0` to `S1` and `S1` to `S2` under the writer authority. If the trigger authority/provenance or dependency graph is incomplete, report stale, indeterminate, or partial impact as appropriate rather than manufacturing acceptance.

## 4. Build the source inventory

Use [source-inventory.tsv](templates/source-inventory.tsv). Include every declared source unit or record an explicit exclusion and reason. Source units may be files, schema objects, interfaces, specifications, configuration definitions, UI states, generated contracts with an identified authored source, or other governed truth.

For each unit record:

- stable ID and source kind;
- authority and ownership;
- included/excluded status;
- supported capabilities, variants, defaults, limits, errors, and lifecycle behavior relevant to documentation;
- declared audiences and documentation obligations;
- file-backed dependency selectors;
- downstream coverage rows and pages; and
- review state on the baseline snapshot.

Do not assume one file equals one capability or one capability equals one page.

## 5. Build the documentation inventory

Use [documentation-inventory.tsv](templates/documentation-inventory.tsv). Inventory:

- content pages;
- overview, landing, and quick-start pages;
- navigation and manifests;
- front matter and structured metadata;
- runnable examples and command blocks;
- shipped images, diagrams, downloads, and other assets;
- shared templates and generators; and
- generated outputs with their authored sources.

Record audience, purpose, primary/supporting role, dependencies, applicable axes, current state, and separate illustration state.

## 6. Perform source-first discovery

For each included source capability:

1. Read the authoritative definition and supported paths.
2. Identify inputs, outputs, defaults, limits, variants, permissions or prerequisites where applicable, failure behavior, and lifecycle consequences.
3. Identify what each declared audience must know or accomplish.
4. Locate existing primary and supporting documentation homes.
5. Compare every material statement and example against source.
6. Record uncertainty rather than filling gaps from memory or witnesses.
7. Add exact source and documentation dependency selectors.

Discovery may run bounded read-only enumeration, schema parsing, link checks, manifest checks, and source searches. It does not authorize content edits.

## 7. Build and reconcile the coverage map

Use [coverage-map.tsv](templates/coverage-map.tsv). Create one row per source capability and materially different audience obligation.

Each row must state:

- source unit and capability;
- audience and required outcome/depth;
- primary documentation home;
- supporting homes;
- relevant examples, commands, media, navigation, and metadata;
- applicable completion axes;
- evidence and dependency selectors;
- covered, gap, deferred, intentionally undocumented, or unchecked state; and
- blocking status under the frozen policy.

Record deferred or intentionally undocumented rows in [deferred-items.tsv](templates/deferred-items.tsv). They do not count as covered. Every row requires a reason, governing decision, and exact revisit trigger.

## 8. Record gaps and decisions

Use [findings-and-gaps.md](templates/findings-and-gaps.md). A documentation gap requires source evidence, affected audience, completion axis, current page or missing home, smallest correction class, dependencies, verification, and blocking status.

For review-only mode, persist gaps and stop without writing. For writable modes:

- proceed when a gap is inside the approved correction class and paths;
- stop for renewed authority when it changes product voice, shared policy, audience, public contract, information architecture, generator, or another workflow boundary; and
- return source contradictions to the authority instead of changing source.

## 9. Issue the writer handoff

An owner/system or the main validator acting in its distinct pre-write authority capacity creates and freezes the authority portion of [authorized-edit-handoff.md](templates/authorized-edit-handoff.md) before delegation. The writer is separate and cannot issue its own authority. After writer work begins, validation may verify but cannot retroactively change or expand the record; material expansion requires a new authority record, baseline, and checkpoint. The handoff includes:

- baseline snapshot and expected repository state;
- mode and bounded correction classes;
- exact allowed and denied selectors;
- allowed actions;
- required evidence IDs;
- affected inventories, coverage rows, pages, assets, and audiences;
- explicit exclusions and stop conditions; and
- prohibited lifecycle, source, publication, and commit actions.

The writer reconfirms the baseline and source evidence before editing. Contradicted truth or material expansion is returned read-only.

## 10. Run the authorized writer session

The writer:

1. Preserves unrelated changes and verifies the exact writable boundary.
2. Reads affected authoritative source without modifying it.
3. Updates only authorized documentation, metadata, navigation, examples, and assets.
4. Maintains primary/supporting-home ownership and cross-links.
5. Records proposed inventory, coverage, gap, or page/asset-matrix deltas in the writer return; it does not edit canonical workflow records.
6. Does not change canonical lifecycle state or deferral disposition.
7. Runs required bounded automated checks and records required independent semantic-review requests.
8. Owns and cleans previews, temporary files, processes, browser profiles, and other generated resources.
9. Returns the completed writer portion of the handoff and stops.

The writer never stages, commits, publishes, synchronizes, or deploys unless separately authorized.

## 11. Plan evidence honestly

Create a finite evidence plan from [evidence-and-safety.md](standards/evidence-and-safety.md). Applicable automated categories include:

- link and shipped-media integrity;
- navigation and manifest consistency;
- formatting and structured metadata;
- safe runnable examples; and
- package-specific deterministic checks.

Executable plans are externally supplied, bounded, and hash-pinned. Evidence records bind to the exact result snapshot.

Semantic accuracy, coverage classification, and audience usefulness require independently recorded review evidence in the [page verification matrix](templates/page-verification-matrix.tsv) and revalidation report. A passing command cannot fill those rows.

If a runner fails to launch, times out, overflows, is interrupted, detects mutation, or cannot confirm cleanup, record a runner failure and stop. Do not create a failed or passing evidence record for a check that did not complete ordinarily.

## 12. Map transitions to the kernel

For an ordinary documentation update, evaluate the writer transition directly. For source-triggered maintenance, evaluate two independent records:

- `S0` to `S1` is the owning product/source workflow's trigger transition. Its own authority/provenance permits the historical source change, and documentation claims use it read-only for dependency invalidation.
- `S1` to `S2` is the documentation correction. A new writer authority is anchored exactly to `S1`, denies source paths, and permits only declared documentation/metadata/assets changes and evidence.

Do not apply source-denied writer authorization to `S0` to `S2`; that conflates authorities and falsely rejects the authorized source trigger. The main validator anchors final currentness to `S2` and proves authoritative source did not change between `S1` and `S2`.

The kernel input uses:

- repository baseline and result snapshots;
- writer authorization anchored to the baseline;
- typed allowed and denied path selectors;
- allowed `add`, `modify`, and `delete` actions;
- required evidence IDs;
- a complete change manifest with result-bound evidence records; and
- baseline claims with exact dependency selectors.

Default writer authorization permits only declared documentation/metadata/assets paths and denies authoritative-source paths. Claims may represent:

- source inventory review;
- documentation inventory review;
- source-to-documentation coverage;
- per-page axes;
- navigation/manifest integrity;
- shared template or policy review;
- asset verification; and
- documentation lifecycle currentness.

The kernel may reject unauthorized source edits, missing/failed/stale evidence, endpoint mismatch, inconsistent transition shape, or other contract violations. It may invalidate affected baseline claims and carry exact unaffected claims through a coherent transition.

A kernel `accept` means only `eligible-for-independent-documentation-revalidation: true`. It cannot create `documentation-current: true`, approve content, settle gaps, or authenticate authority/evidence. Version-1 evidence and evaluation artifacts remain unkeyed and unlinked.

See [minimal-sanitized-example.md](examples/minimal-sanitized-example.md) for exact records.

If an authorized trigger contains docs-only changes and needs no separate correction, revalidate the affected graph at `S1`. No writer transition is required. A tool that requires a transition may evaluate a coherent no-change `S1` to `S1` record with an empty manifest and result-bound evidence; it must not invent a change. Missing or unverified trigger authority/provenance cannot become kernel acceptance: use indeterminate for unbound/inconsistent transitions, stale for known affected claims awaiting valid revalidation, and partial for an incomplete impact graph.

## 13. Independent main validation

Use [revalidate-documentation.md](prompts/revalidate-documentation.md) and [revalidation-report.md](templates/revalidation-report.md). The main validator independently verifies:

- actual ordinary writer transition, or both the owning `S0` to `S1` trigger authority/provenance and separate `S1` to `S2` writer transition, with complete changed paths for each;
- writer authorization, exclusions, and absence of source edits;
- source and documentation inventories;
- affected and carried coverage rows;
- every changed page, navigation file, metadata record, example, and asset;
- every applicable completion axis;
- required automated evidence at the result snapshot;
- semantic source accuracy and audience usefulness review;
- broken shipped media and navigation integrity;
- deferral triggers and intentionally undocumented rows;
- unrelated-change preservation and generated-resource cleanup; and
- residual gaps, unchecked scope, and expansion questions.

If work is incomplete or incorrect, return a remediation handoff to a separate writer session. The validator does not repair it during revalidation.

## 14. Advance lifecycle state

Only after successful independent revalidation may the main validator update the [lifecycle record](templates/lifecycle-record.md).

Record:

```text
documentation-current: true
result-snapshot: SNAPSHOT_ID
open-blocking-gaps: none
unchecked-scope: none
```

only when every condition in [completion-and-invalidation.md](standards/completion-and-invalidation.md) holds.

Otherwise record:

```text
documentation-current: false
blockers: exact list
unchecked-scope: exact list or none
```

Illustration status is recorded separately and does not alter this binary value unless illustration was explicitly required. Lifecycle advancement does not authorize publication or commit.

## 15. Invalidate and maintain

For every later complete transition:

1. Classify the transition as an owning workflow trigger (`S0` to `S1`) or documentation correction (`S1` to `S2`); never merge their authority records.
2. For a trigger, require its owning workflow authority/provenance and evaluate exact dependencies for source inventories, coverage rows, pages, navigation, templates, policy, assets, examples, deferrals, and lifecycle claims.
3. Reopen matched claims and fired deferral triggers.
4. When correction is required, issue a new docs-only, source-denied writer authority anchored to `S1` and evaluate only `S1` to `S2`.
5. Preserve unmatched claims only through each coherent exact transition and make endpoint-unbound or inconsistent-transition claims indeterminate.
6. Treat missing trigger authority/provenance or unknown impact as stale/indeterminate/partial, never accepted by assumption.
7. Restamp binary lifecycle state only after independent revalidation at `S1` when no correction is needed or at `S2` after correction, with source truth unchanged during writer work.

Do not preserve a currentness certificate by date, branch name, document version label, or assumption. It is bound to content state and declared dependencies.

## 16. Partial and stopped runs

At a budget or access boundary:

- stop safely;
- persist completed inventory and coverage rows;
- list unchecked source, pages, audiences, axes, examples, assets, and dependencies;
- name blockers and exact next action;
- keep `documentation-current: false`; and
- do not translate “no gap found yet” into currentness.

The authority may extend, narrow, split, or stop the run. A narrower scope needs a new explicit claim boundary.
