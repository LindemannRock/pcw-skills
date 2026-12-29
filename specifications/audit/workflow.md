# Software Audit Workflow

This workflow runs finite, repeatable audits for security, permissions, privacy, correctness, data integrity, reliability, compatibility, public contracts, and material performance. It is independent of language, framework, repository host, and coding agent.

Read [terminology.md](terminology.md) and the standards under [standards/](standards/finding-admission.md), including [compatibility invalidation and release handoff](standards/compatibility-invalidation-and-release-handoff.md), before starting. Select the correct lifecycle template:

- Before the first public release: [pre-release-audit.md](templates/pre-release-audit.md)
- After the first public release: [post-release-audit.md](templates/post-release-audit.md)

Tooling and adopter overlays may resolve the stable operation, mode, request-type, template, and disposition vocabulary from [contract.json](contract.json). The JSON record describes this workflow's topology; this document and the linked standards remain its normative behavioral authority.

## Select applicable criteria

Start with the project's adopted requirements and applicable platform obligations. For each surface, record the source, version and criterion ID where available, applicability and reason, expected behavior, evidence and recheck trigger. Distinguish required checks from proposed guidance. Report missing or conflicting requirements as unresolved and identify the decision needed. Explain exclusions. Never infer compliance from this workflow or a passing example.

Build the inventory from supported entry points, consumers and data flows. Keep accepted area IDs. A1 through Ax are local labels with no standard meaning. Map requirements to areas many-to-many. Use [ISO/IEC 25010:2023](https://www.iso.org/standard/78176.html) as a product quality lens. Consider functional suitability, performance efficiency, compatibility, interaction capability, reliability, security, maintainability, flexibility and safety. Identify material risks and observable checks, including failure paths. A category alone cannot establish a finding.

- For a host extension, trace installation, upgrades, hook contracts and supported host versions. Check the behavior through the host as well as in isolation.
- For a web UI, check keyboard operation and focus against applicable [WCAG 2.2](https://www.w3.org/TR/WCAG22/) criteria. For web and API security requirements consult [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/).
- For a native client, consider [OWASP MASVS](https://mas.owasp.org/MASVS/) for device storage and platform interactions. Assess its backend separately. Check offline and reconnect behavior where supported.
- For a library or CLI, exercise a consuming application or script against the shipped interface and supported versions. Check incompatible inputs and documented failure behavior.

Combine relevant surfaces. For example, changing a shared serializer reopens dependent export and import checks when their contracts use that representation. Record the producer, consumers and check even across repositories.

## 1. Invariants

1. Every audit has a finite scope, mode, and time budget.
2. Every included file belongs to exactly one primary area.
3. Discovery is read-only for product source, tests, generated assets, public documentation, translations/localizations, schemas, and application data.
4. Only the main audit admits findings and updates canonical dispositions or closure state.
5. The original audit request never authorizes fixes.
6. The owner approves exact finding IDs and a fix batch before source edits.
7. Every fix runs as a separate coordinator-dispatched operation whose authority and return status are visible to the owner.
8. A fix implementer cannot assign findings, broaden the product contract, mark itself done, or accept its own work.
9. The main audit independently revalidates the actual diff and verification evidence.
10. Medium-risk, Full-mode, cross-package, and multi-area changes require exact commit checkpoints before dependent work continues.
11. No speculative candidate receives a finding ID.
12. No scope expansion is silent. Material expansion stops for renewed owner approval.
13. Tests own and clean their resources; blanket cleanup cannot hide leaks.
14. Customer/release packages remain separate from development test infrastructure.
15. Time pressure changes the reported scope and residual risk, never the evidence or authorization standard.
16. One visible coordinator owns routing and exactly one next action without gaining finding, fix, validation, commit, closure, or release authority.
17. Every dispatched operation has a frozen [Authority Envelope](templates/authority-envelope.md); provider features never grant workflow authority.
18. At most one uncommitted writable batch owns a target repository/worktree, and every writable operation requires exact owner approval plus its active lease.
19. Durable recovery comes from the canonical lifecycle record, repository state, and returned handoffs, never conversation history.

## 1A. Coordinate the lifecycle

Use [coordinate-audit.md](prompts/coordinate-audit.md) and [coordination-and-writable-ownership.md](standards/coordination-and-writable-ownership.md) as the stable owner-facing entry and recovery contract.

The coordinator reads canonical state and exact repository observations, discovers or receives provider capabilities, persists the owner-selected `managed-workers`, `manual-sessions`, or `hybrid` execution mode, dispatches bounded operations, receives their handoffs, and maintains one unambiguous next action. `Hybrid` is recommended when managed read-only workers, an owner-visible coordinator, independently authorized writable workers, and manual fallbacks are all available.

The coordinator is routing/state authority only. Main-audit discovery and admission, owner approval, fix implementation, triggered documentation/localization writing, independent validation, commit execution/verification, and closure/release decisions retain their separate authorities. Provider commands, reviews, agents, jobs, and sessions are transport adapters and cannot establish authority or independence.

Every dispatched operation receives a complete [Authority Envelope](templates/authority-envelope.md). If an operation is already running elsewhere, bind its provider reference or durable descriptive assignment token, do not duplicate it, and set the sole next action to receiving its handoff.

Persist coordination inside the existing lifecycle record's `Audit coordination` section. Do not create another tracker. `Continue PCW.` means reconstruct the next valid action from that section, exact repository state, and durable handoffs. Stop on stale handoffs, unexpected source movement, ambiguous path ownership, or conflicting writable batches.

## 2. Choose lifecycle, request type, mode, and budget

Record the package lifecycle first. A pre-release audit creates the release baseline; a post-release audit starts a new cycle without rewriting historical closure.

Classify the request:

- **Complete:** all declared package areas plus final seams.
- **Targeted:** one named risk, area, behavior, incident, or change window. It cannot claim package-level closure.
- **Change-triggered:** changed files, owning areas, declared dependants, and affected seams after a feature, dependency, migration, or sensitive change.

Choose Quick, Standard, or Full using [scope-and-time-control.md](standards/scope-and-time-control.md). Record an exact discovery budget and a separate maximum budget for any future approved fix batch. The budget is a stop condition, not authority to skip evidence.

## 3. Establish the repository baseline

Before scanners or agents:

1. Read repository and package instructions completely.
2. Locate the owning repository for every in-scope path, including nested repositories and shared packages.
3. Record `BASELINE_SHA`, branch, tags relevant to lifecycle, and worktree/staging state for each repository.
4. Preserve unrelated changes. Stop only when existing changes overlap the audit record, source inventory, or declared audit scope and cannot be safely isolated.
5. Read existing audit lifecycle records, settled findings, owner decisions, plans, and known release constraints.
6. If a legacy mixed-lifecycle record exists, migrate it without changing historical IDs, dates, decisions, or status. Split history at a verified public-release boundary.

Follow [repository-and-commit-safety.md](standards/repository-and-commit-safety.md).

## 4. Freeze the scope contract

Create a [source inventory](templates/source-inventory.tsv) with:

- every included authored file;
- exactly one primary area per file;
- excluded paths and reasons;
- repository ownership;
- generated/distribution status;
- applicable risk notes.

Record:

- package version and source snapshot;
- lifecycle, request type, audit mode, and budget;
- included file count and zero unassigned files;
- area map, dependencies, downstream consumers, and seams;
- applicable audit lenses;
- capability matrices for repeated variants;
- required quality, test, build, database, documentation, localization, CI, and release handoffs.

Typical areas include control plane, public APIs, configuration/persistence, write lifecycle, read/processing core, storage/backend parity, user interface/frontend, integrations, and tests/quality/package metadata. Areas are stable coverage units, not temporary agent assignments.

Standard lenses are:

1. Trust, access, privacy, and secrets
2. Input validation and output/context safety
3. Correctness and state lifecycle
4. Persistence, transactions, concurrency, retry, and recovery
5. Performance, bounds, and resource use
6. Portability and variant parity
7. Public contracts and compatibility
8. Maintainability only where drift causes a current product or release-safety failure
9. Tests, verification, cleanup, packaging, and CI enforcement

### Propose the first area map

Start with the project's own method and any accepted map. For a new map without local rules, use the following defaults. These steps are for planning. Do not assign findings, close areas or issue certificates.

1. Establish the candidate and repository roots. Enumerate the actual project files, including applicable untracked and ignored inputs. Separate installed tools, vendored and generated files, and record exclusions with reasons. Unknown inventory stays open.
2. Start one area per independently invoked behavior family, such as a screen, host hook, public library interface, API operation, background consumer or scheduled job. Group variants that share a contract and acceptance test. Follow each entry point through private helpers and resources. Keep a helper with its only caller family, even if its output later crosses a boundary.
3. Give each distinct contract used directly by multiple families its own area. Examples include a queue shared by a producer and worker, or a common renderer and its dynamic catalogs. Keep the shared implementation and dedicated resources together. Treat a dependency used through another area as a downstream impact, not a second owner.
4. Group package metadata, documentation, tests and distribution controls in a verification area per package by default. Map each assertion to the behavior it actually checks. Note missing or partial checks. Split or merge areas only with a stated reason such as different ownership, failure isolation or independent validation. Avoid one area per file or a fixed quota.
5. Assign provisional A1 through Ax in order of entry point families, shared contracts, then verification. Within a group sort by repository-relative anchor path in UTF-8 byte order, using the entry point or shared implementation as anchor. Break ties by capability name. A file serving multiple roles gets one primary owner and links to other users.
6. Reconcile the inventory against the proposed map. Show the paths, total included, exclusions, unassigned and duplicate counts. For each interaction record producer, consumer, data or invariant, and the check that would detect a break. Trace persisted data, dynamic lookups, packaging and downstream callers beyond imports.
7. For each area propose the exact claim, affected inputs, independent evidence needed and changes that would reopen it. Separate proved facts from planned checks. Confirm the baseline, unresolved scope, lifecycle, budget and authority before freezing the map.

On resumption, load the accepted IDs first. For uncovered behavior use steps 1–4 and 6–7 above. Include a named verification area for supporting material unless an existing area covers it. Until the full ID history (including retired IDs) and allocation rule are confirmed, propose additions by name only. Never infer the next ID from the largest visible number. Then append new IDs without reordering old ones. Record replacements or splits with their predecessors, reasons and affected coverage. Never silently transfer acceptance. If no durable map exists, return a proposed map and identify where it could be saved with permission.

## 5. Read-only discovery

For each area:

1. Read every owned file and its supported callers/consumers.
2. Trace declared product paths end to end.
3. Complete each applicable lens and matrix row.
4. Check shared authorities and representative consumers before proposing a package-local divergence.
5. Compare current observations with settled findings and owner decisions to prevent re-flags.
6. Keep questions unnumbered until evidence is complete.
7. Persist substantial analysis in the lifecycle record or an indexed [evidence appendix](templates/evidence-appendix.md).

Automation may enumerate files, search callers, run read-only static checks, build matrices, compare manifests, validate links, and collect non-secret environment facts. Automated confidence is not admission evidence. Human authorization remains required for scope, fixes, data mutation, shared-package changes, risk acceptance, commits, and release.

Reviewer, agent, scanner, or pass count is not coverage evidence. Coverage comes from the reconciled inventory, completed lenses and capability rows, supported end-to-end traces, declared seams, and main-audit revalidation.

An audit session may write only its declared audit record, source inventory, and evidence appendices. It must not launch a writable background process or subagent to implement work.

Persist evidence in an indexed appendix when it spans sessions, revalidates several historical items, includes environment or downstream-consumer observations, analyzes compatibility/schema/migration/removal consequences, or would obscure canonical lifecycle state. The appendix records its source and applicable environment snapshot, scope, review state, canonical record, and supported items. It is evidence only: finding status, dispositions, owner decisions, approved batches, area state, current handoff, and closure remain in the canonical lifecycle record.

## 6. Apply the Finding Admission Gate

Before assigning any ID, apply [finding-admission.md](standards/finding-admission.md). The main audit must prove all applicable elements:

- supported producer or trigger;
- product responsibility and exact current or verified historical origin;
- supported reachability;
- concrete impact;
- violated product or release contract;
- realistic likelihood and exposure;
- safeguards and actual current behavior;
- smallest proportionate correction boundary;
- feasible supported regression proof;
- tracker, shared-authority, and convention checks.

Outcomes:

- **Pass:** assign a cycle-local ID and record complete evidence.
- **Fail:** drop before the tracker; it is not N/A, deferred, or a blocker.
- **Unresolved:** keep as an unnumbered audit question in the main audit.
- **Maintenance observation:** optionally record outside the tracker as non-blocking backlog.

Severity reflects impact and realistic exposure together. Architecture, code quality, test coverage, UX, and feature observations become findings only when they cause a concrete supported-product failure or material release-safety/verification failure.

An admitted, real, fixable finding remains open and is proposed for owner review by default. Low severity, inconvenience, or fix effort does not turn it into N/A and does not by itself justify deferral or acceptance. Deferred and accepted dispositions require an explicit owner decision with the reason, safeguards, and revisit or release consequence recorded.

## 7. Present owner review and stop

For every admitted finding, create a self-contained summary using [owner-review-summary.md](templates/owner-review-summary.md). Include:

- ID, severity, and plain issue;
- supported trigger and current outcome;
- concrete impact and exposure;
- smallest proposed correction and explicit exclusions;
- risks, tests, manual checks, and handoffs;
- release-blocker or follow-up classification;
- whether it is a straightforward proposed batch item or needs a genuine owner choice.

The owner may approve exact findings as a coherent fix batch, amend scope, reject, defer, accept risk with safeguards, or request more discovery. Approval is never inferred. After recording the decision, return the decision handoff to the coordinator and stop the operation. Use [owner-review.md](prompts/owner-review.md) for the checkpoint. The owner is never asked to locate a prior audit or fix session.

## 8. Run a separate approved fix operation

Start from [run-approved-fix.md](prompts/run-approved-fix.md) and [fix-handoff.md](templates/fix-handoff.md).

Before editing, the fix operation must have a frozen Authority Envelope, exact owner approval, and the target's single writable lease. It must then:

1. Verify current commit and worktree against the handoff.
2. Reconfirm each approved finding exists. If admission evidence is missing or contradicted, return read-only to the main audit.
3. Record clean baseline gates and exact counts.
4. Trace entry points, inputs, orchestration, writes, reads, caches, queues, jobs, consumers, variants, failures, maintenance, and cross-package effects.
5. Present any materially changed implementation scope for renewed owner approval.

Then it may implement only the exact approved boundary, add supported regression proof, and run applicable focused checks. Documentation/localization changes that the fix necessarily triggers are returned to the coordinator for their independently authorized writer and validator operations. A same-worktree writer may receive the active coherent batch lease only after the prior writer returns it; two writers never operate concurrently.

Where practical, preserve red/green sensitivity with the same supported reproduction or precise invariant failing before the correction and passing afterward. Do not destructively revert an owner worktree to manufacture it. If the proof is added after the source change, establish sensitivity through safe focused mutation, retained pre-fix evidence, or a justified structural/manual check that would fail if the defect returned.

The fix must sweep:

- **implementation siblings:** repeated helpers, storage primitives, code shapes, or rules;
- **capability siblings:** entry points, backends, databases, editions, runtimes, and UI/command/API twins promising the same behavior.

New siblings outside the approved batch are returned as unadmitted candidates. The fix operation does not assign IDs, edit the expanded scope, or launch another writable batch. The coordinator may amend the same batch after renewed owner approval only for a genuine prerequisite, queue the candidate until the active batch's commit/no-change checkpoint, or use a separately identified isolated worktree with independent authority and a later authorized integration transition. Shared dirty-worktree concurrency is forbidden.

The fix operation does not edit canonical audit statuses. It returns a structured Fix Handoff and proposed safety report to the coordinator, then stops.

### Kernel mapping for an approved fix

An adopter may submit the exact owner-approved fix transition to the shared kernel. The authorization must bind the audited baseline, exact allowed and denied path selectors, allowed actions, and result-bound evidence requirements. The change set runs from that same audited baseline to the returned fix result. Baseline finding and area claims declare their path dependencies so a changed dependency is invalidated while an unaffected claim can carry forward to the coherent result snapshot.

Kernel acceptance means only that the submitted transition stayed within the supplied bounded authority and carried passing result-bound evidence. It makes the result eligible for main-audit revalidation. It does not authenticate the owner, actor, approval, or execution provenance; mark a finding Done; close an area, seam, or audit; approve a release; apply finding admission or severity; or select Quick, Standard, or Full mode. Those decisions remain exclusively in this audit workflow.

## 9. Mandatory infrastructure expansion stop

Stop before editing when the correction or verification would materially expand into any of these:

- broad static-analysis cleanup outside the finding's paths;
- a new disposable application/environment platform;
- CI or release-pipeline redesign;
- database-engine certification or a new compatibility matrix;
- shared tooling or shared-package changes;
- broad fixture rationalization or test-suite reorganization;
- root-workspace or cross-repository infrastructure;
- customer-package/export restructuring.

The return must state the exact discovered prerequisite, why it is necessary, affected repositories and paths, expected effort, alternatives, release impact, and the smallest separate project boundary. No broad infrastructure project begins without renewed owner approval and its own budget, fix session, revalidation, and commit checkpoint.

A required gate that cannot run safely may be a **verification blocker**. It does not automatically authorize the infrastructure needed to make it run. Use [scope-and-time-control.md](standards/scope-and-time-control.md) to decide whether to pause, create a separate prerequisite, narrow the release claim, or accept a follow-up.

## 10. Independent main-audit revalidation

Use [revalidate-fix.md](prompts/revalidate-fix.md). The validator receives its own read-only Authority Envelope and must be independent of every writer whose result it evaluates. A provider self-review by the implementer is supporting evidence only, never independent acceptance. The main audit is read-only for product source and independently verifies:

- actual diff and changed-file ownership;
- finding-by-finding correction;
- end-to-end impact trace completeness;
- implementation and capability family sweeps;
- regression sensitivity: would the test fail if the defect returned?;
- negative/edge cases and preserved behavior;
- exact resource ownership and cleanup;
- focused, full, build, compatibility, and quality-gate results;
- documentation, localization, CI, database, and release handoffs;
- scope deviations and unintended changes.

If validation fails, the main audit returns a remediation handoff to the coordinator. The coordinator routes it under the active coherent batch and lease; the main audit never repairs the candidate itself.

Only after acceptance may the main audit mark the finding done, advance the area, and finalize the [Area Fix Safety Report](templates/area-fix-safety-report.md). If a commit checkpoint is required, the finding remains accepted but checkpoint-pending until exact commit verification completes.

Focused evidence, complete package gates, and area/commit/closure eligibility remain distinct. A correction may be behaviorally accepted when the exact diff and risk-specific evidence pass and a known complete-gate failure is proved to belong to another identified path or inherited change. Record that attribution once and do not rerun an unchanged known-failing gate. The finding may be Done with an explicit gate-blocked note, but the area, lease release, commit checkpoint, audit closure, and package/release claim remain blocked until mandatory complete gates pass or receive a disposition permitted by the governing release contract.

## 11. Commit checkpoint

Use [verify-owner-commit.md](prompts/verify-owner-commit.md). The owner commits, or explicitly authorizes an agent to commit, the exact accepted change. Commit authority is separate from coordination and validation authority.

Verify:

- expected parent and resulting commit identifier;
- exact included paths and absence of next-area or unrelated changes;
- patch/diff identity where required;
- staging and worktree state in every affected repository;
- audit-owned paths clean after commit;
- dependency and release ordering for shared packages.

Do not begin a dependent writable batch while its checkpoint is pending. The active batch keeps the writable lease while it owns uncommitted changes. A no-change area binds its certificate to the current commit and records that no commit was needed.

## 12. Area closure and invalidation

Close an area only when inventory, lenses, matrices, admitted findings, fixes, safety report, required manual checks, handoffs, revalidation, and commit checkpoint are complete.

Closure is monotonic. Invalidate only when:

- an owned file changes;
- a dependency or shared contract changes;
- an affected seam changes; or
- new evidence proves a specific coverage row incomplete.

Reopen only the affected areas and seams. Do not restart unrestricted whole-package discovery.

## 13. Final seams and cycle closure

Standard complete cycles and Full cycles require [final-seams-and-closure.md](prompts/final-seams-and-closure.md). Quick targeted reviews close only their declared slice.

Check applicable seams such as request → service → persistence, configuration → hydration → runtime, write → read → update → delete → maintenance, queue → retry → accounting, source → generated distribution, and package → shared dependency → representative consumer.

If a seam produces a candidate, apply admission before assigning an ID. Fixes still require owner approval and a separate fix session.

Classify every unresolved or accepted item using [release-blocker-classification.md](standards/release-blocker-classification.md). Audit closure and release authorization remain distinct:

- The main audit may recommend release, delay, or release with accepted follow-ups.
- Only the owner makes the release decision.
- Release may proceed with explicitly accepted follow-ups when no supported release blocker remains, required release gates pass or have an explicit owner disposition, and residual risk is recorded.
- A deadline does not convert an unknown, failed gate, or supported blocker into success.
- An incomplete Quick or budget-limited review must use scoped language and cannot claim package-level audit closure.

Closure statement for a complete scope:

> All declared audit areas and seams were completed for source snapshot `FINAL_SHA`. Every admitted in-scope finding was resolved or has an explicit owner disposition. Open supported release blockers: zero.

This is a snapshot claim, not a guarantee that unknown defects do not exist.

### Compatibility closure and release handoff

Apply [compatibility-invalidation-and-release-handoff.md](standards/compatibility-invalidation-and-release-handoff.md) whenever the package declares runtime, host-platform/framework, extension, database/backend, or public compatibility support.

The audit owns inspection of declarations and public claims, contradiction admission, identification of compatibility-sensitive paths and seams, proportional per-row invalidation, evidence-reuse decisions, and the exact handoff to release. It does not own final release-matrix execution, runner synchronization, package smoke execution, release-checklist normalization, or `release-ready` state.

A pre-merge audit may close for its declared snapshot while recording a post-merge exact-candidate compatibility handoff. That handoff does not require another unrestricted audit: later revalidation reopens only affected areas, seams, assumptions, and matrix rows. `audit-final` and `release-ready` remain separate decisions.

## 14. Pre-release debt gate

Before first public release, run a focused read-only review of deferred/accepted items, source-dependent N/A rulings, compatibility wrappers, fallbacks, deprecated paths, legacy schema, parked cleanup, and transitional test/build infrastructure.

Removal of schema, data, compatibility, or public contracts requires:

1. current and historical producer/consumer evidence;
2. workspace and downstream consumer search;
3. read-only environment object/data inventory;
4. fresh-install, current-install, upgrade, uninstall, and rollback consequences;
5. exact backup, cleanup, and recovery procedure;
6. explicit owner approval;
7. a separate fix session and independent revalidation.

An old deferral is not automatically renewed. Every item must be fixed, replaced, proven N/A, or explicitly accepted/deferred for the release.
