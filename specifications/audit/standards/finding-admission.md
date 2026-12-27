# Finding Admission Standard

The main audit completes this gate before assigning an ID, adding a tracker row, asking for fix approval, or writing a fix prompt.

## Required evidence

1. **Supported producer or trigger** — Identify the authored UI, API, command, job, event, integration, configuration, install, migration, persistence, or ordinary operational-failure path.
2. **Product responsibility and origin** — Prove current source produces the state or identify an exact released version, migration, import, or environment artifact with source-backed origin.
3. **Supported reachability** — Trace a real supported caller from accepted input to the affected read, write, output, maintenance, or failure path.
4. **Concrete impact** — Demonstrate a wrong permission, disclosure, result, state, data outcome, crash, broken workflow, public-contract breach, material operational failure, or measurable realistic performance harm.
5. **Contract breach** — State the documented, encoded, or established invariant that is violated.
6. **Likelihood and exposure** — Evaluate actor, frequency, prerequisites, persistence, variants, recovery, and affected users/environments.
7. **Safeguards** — Check validation, transactions, constraints, framework guarantees, retries, fallbacks, tests, release practices, and operator controls.
8. **Proportionate correction** — Define the smallest coherent behavior correction and its affected areas/packages. Avoid a broad subsystem unless the supported defect requires it.
9. **Behavioral proof** — Identify a supported pre-fix reproduction or precise violated invariant and a regression check that would fail if the defect returned.
10. **Prior authority check** — Check settled findings, tests, shared authorities, representative consumers, and team conventions.

## Excluded by default

These are not formal findings unless the evidence above proves the product creates them or promises to handle them:

- manual database, filesystem, cache, or queue corruption;
- invalid trusted configuration outside its documented contract;
- direct internal-object mutation, reflection, or unauthored construction;
- unsupported hot reload or live mutation;
- hypothetical partial writes without a verified non-atomic product path;
- unverified historical or “legacy” possibilities;
- dead private code, stale comments, naming, ordering, style, abstraction preference, or cosmetic cleanup;
- test-only states whose only producer is the fixture itself;
- optional hardening with no demonstrated contract failure.

## Admission outcomes

| Outcome | Action |
|---|---|
| Pass | Assign the next cycle-local ID and record all evidence |
| Fail | Drop before the tracker; do not call it N/A or deferred |
| Unresolved | Keep unnumbered in main-audit evidence and continue read-only validation |
| Maintenance observation | Record outside the tracker only if useful; it does not affect closure |

Once a candidate passes, keep it open and propose the smallest proportionate correction at owner review. Do not relabel an admitted finding N/A because it is inconvenient or low severity. Deferral or acceptance is an explicit owner disposition and records the reason, safeguards, and revisit or release consequence.

## Severity and category

Severity combines demonstrated impact and realistic exposure. Do not rate only the worst imaginable terminal effect. Categories such as Architecture, Code Quality, Test Coverage, UX, or Feature require the same concrete product or material release-safety proof as a Bug or Security finding.

## Minimum finding record

- Admission date and main-audit role
- Severity, category, area, file/symbol
- Producer, origin, reachability, contract, impact, exposure, and safeguards
- Shared-authority and representative-consumer checks
- Unsupported scenarios excluded
- Root-cause family and end-to-end trace
- Affected areas, dependencies, seams, and preserved invariants
- Implementation and capability sibling sweeps
- Smallest correction and prohibited expansion
- Regression, edge, manual, and compatibility expectations
- Documentation/localization/CI/database/release handoffs
- Owner-review classification and current status
