# Scope and Time Control

Mode changes coverage depth and claim language. It never merges coordinator, audit, fix, writer, validation, commit, or closure roles or weakens admission, approval, writable ownership, cleanup, revalidation, or commit safety.

## Required budget record

Before discovery, record:

- mode and request type;
- exact included areas, files or change window, and seams;
- excluded surfaces and why;
- discovery budget in reviewer-hours or elapsed working days;
- checkpoint cadence;
- separate provisional ceiling for any later owner-approved fix batch;
- stop conditions and partial-report language;
- release deadline, if relevant.

## Modes

| Mode | Default discovery budget | Boundary | Required output | Permitted claim |
|---|---:|---|---|---|
| Quick | 2–4 reviewer-hours | One named risk, incident, change window, or area; normally up to 25 authored files and only directly affected seams | Slice inventory, applicable lenses, admission results, owner review or clean targeted handoff | Targeted scope only; never package-level closure |
| Standard | 1–3 reviewer-days | Complete small package or 3–7 stable areas; normally up to 175 authored files; all applicable lenses and declared seams | Reconciled inventory, area/dependency map, matrices where repeated, per-area lifecycle, final seams for complete request | Package closure only if the complete declared package scope fits and finishes |
| Full | Owner-agreed phased budget, normally 3–10 reviewer-days before fix work | Complete package baseline with 8–15 areas or risk-adjusted equivalent; all authored source, test/quality surfaces, capability matrices, dependencies, and final seams | Complete lifecycle record, per-area certificates, safety reports, commit checkpoints, final seams, release classification | Package-level snapshot closure when every declared area and seam completes |

File counts guide planning; architecture and risk may raise the mode. A smaller shared or security-sensitive package may require Standard or Full treatment.

## Budget exhaustion

At 75% of the budget, update coverage completed, coverage remaining, admitted blockers, likely follow-ups, and expansion risks. At the limit:

1. stop new discovery safely;
2. persist evidence, inventory state, unresolved questions, and the next exact step;
3. report `Partial` rather than `Clean` or `Closed`;
4. classify only admitted issues; unknown scope remains unknown;
5. ask the owner to extend, narrow, split, or stop.

Do not rush admission, skip variants, or implement fixes to “save time.”

## Scope expansion gate

Stop and request renewed owner approval when work would add:

- a new package/repository or shared component;
- new public behavior or compatibility promise;
- schema/data removal or mutation;
- a broad refactor or sibling family outside the batch;
- material static-analysis debt cleanup;
- disposable environment/platform engineering;
- CI redesign or new database certification;
- broad test rationalization or customer-package restructuring.

The expansion proposal must include evidence, necessity, exact paths/repositories, alternatives, effort estimate, release impact, new budget, and rollback/stop conditions.

When expansion is an unavoidable prerequisite for an active writable batch, stop before editing it and obtain renewed approval for one coherent amended batch. Otherwise queue it until checkpoint or use a separately authorized isolated worktree. Never open another writable batch in the same dirty worktree.

## Release-deadline escape hatch

A deadline permits a narrower decision, not weaker truth. The main audit may recommend:

- **Delay:** an open supported release blocker or required unsafe/failed verification remains.
- **Proceed:** no supported release blocker remains and required gates/handoffs pass.
- **Proceed with accepted follow-ups:** remaining admitted items are non-blocking, the owner explicitly accepts each with safeguards and a revisit trigger, and residual unchecked scope is stated.

An incomplete audit must say exactly what was not reviewed. Optional CI redesign, broad static cleanup, disposable-environment work, or database certification does not silently consume the audit or automatically block release; its blocker status depends on whether the current release contract can be verified safely without it.
