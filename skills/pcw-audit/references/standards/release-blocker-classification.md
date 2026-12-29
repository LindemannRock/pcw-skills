# Release-Blocker Classification

Audit severity and release blocking are related but not identical. Classify each admitted open item against the actual release contract.

## Release blocker

An item blocks the target release when evidence shows at least one of:

- a realistically reachable critical/high-impact security, privacy, permission, secret, or data-integrity defect;
- a broken core supported workflow with no acceptable mitigation;
- loss/corruption risk or irreversible migration/schema hazard;
- a required supported platform, database, backend, public API, or upgrade path cannot meet its advertised contract;
- mandatory release verification cannot run safely or truthfully, so the relevant supported claim is unverified;
- customer/release packaging includes unsafe credentials, owner-private state, or development infrastructure;
- a legal, regulatory, contractual, or owner-defined release requirement fails.

Record the supported trigger, affected release promise, mitigation options, and evidence required to clear the blocker.

## Post-release follow-up

An admitted item may be a follow-up when:

- practical impact/exposure is low or bounded;
- the core release contract remains met;
- a safe workaround or safeguard exists;
- no irreversible data or compatibility risk remains;
- required release gates still provide truthful evidence;
- the owner explicitly accepts the residual risk, names an owner, and records a revisit trigger or target.

Low severity does not automatically mean follow-up, and high severity normally blocks unless evidence demonstrates the release is not exposed.

## Verification and infrastructure items

Static-analysis cleanup, disposable environments, CI redesign, broad test rationalization, and database certification are not automatically release blockers or automatically in scope.

Ask:

1. Is the work necessary to verify a supported release promise?
2. Can the promise be verified safely and truthfully by a smaller existing method?
3. Is the missing verification mandatory under team policy?
4. Would the infrastructure enter customer packages or change shared systems?

If material new infrastructure is necessary, record a verification blocker and stop for a separately approved prerequisite. Do not build it inside an ordinary code audit.

## Release recommendation

The main audit reports one recommendation:

- `Release recommendation: DELAY — supported blockers: ...`
- `Release recommendation: PROCEED — supported blockers: none`
- `Release recommendation: PROCEED WITH ACCEPTED FOLLOW-UPS — supported blockers: none; accepted items: ...`

Also report unchecked scope, failed/waived gates, handoff status, and residual risk. Only the owner records `Release decision: ...`.
