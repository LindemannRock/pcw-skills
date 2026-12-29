# Audit Coordination and Writable Ownership

This standard keeps audit roles independent while giving the owner one stable coordination surface. It governs routing and durable state only. It does not authenticate actors, grant product authority, mediate tools, or manufacture proof.

## One visible coordinator

One coordinator is the visible lead for a workflow run. The coordinator reads the canonical lifecycle record and exact repository observations, selects the next valid operation, issues or returns one bounded handoff, receives operation results, and maintains exactly one next action.

The coordinator must never ask the owner to find a historical conversation, remember which session owns work, or reconstruct scope from chat history. An unavailable execution context is replaced with one named, copy-ready recovery prompt built from canonical state and fresh repository observations.

Coordination authority does not include authority to:

- admit or approve a finding;
- approve a fix or expand owner-approved scope;
- edit product source, tests, documentation, localization, generated assets, schemas, or data;
- implement and independently accept the same result;
- change another workflow's canonical status;
- stage, commit, publish, release, or make a closure/release decision without the separately required authority.

The coordinator may update only the `Audit coordination` section and routing metadata expressly owned by that section. The main audit remains the authority for findings, dispositions, area state, fix acceptance, and audit closure.

## Role and authority matrix

| Role | May write | May decide or accept | Must return to |
|---|---|---|---|
| Coordinator | Canonical coordination/routing section only | Next operation and routing consistency only | Owner-facing status |
| Main audit/discovery | Declared audit record, inventory, and evidence only | Finding admission and owner-review proposal | Coordinator |
| Owner | Explicit decisions and separately authorized product actions | Finding/fix scope approval, risk, commit, and release decisions | Coordinator or named checkpoint |
| Fix implementer | Exact leased product/test paths in the approved batch | No finding, canonical status, or self-acceptance decision | Coordinator |
| Documentation/localization writer | Exact leased workflow-owned paths under separate writer authority | No independent currentness or audit acceptance | Coordinator and owning validator |
| Independent validator/main-audit revalidator | Audit/validation records only; product result read-only | Accept or reject the exact returned result when independent | Coordinator |
| Commit actor/checkpoint verifier | Exact accepted commit under separate authority / verification record only | Commit execution or checkpoint verification, never both by implication | Coordinator |
| Closure/release authority | Governing lifecycle records only | Audit closure remains main-audit-owned; release decision remains owner-owned | Coordinator/owner checkpoint |

One person or provider may perform more than one role at different times only when the required independence and authority boundaries remain provable. No actor may implement and independently accept the same result.

## Provider capabilities and execution mode

At run start or recovery, discover or receive the provider's relevant capabilities:

- managed foreground or background workers;
- persistent worker or task identifiers;
- separate execution contexts;
- read-only and writable permission boundaries;
- cancellation, interruption, and resumption;
- structured result and handoff delivery.

The owner selects one persisted execution mode:

- `managed-workers`
- `manual-sessions`
- `hybrid`

Recommend `hybrid` when the provider can support it: managed read-only workers for bounded discovery and independent revalidation; the visible coordinator for routing, owner review, and lifecycle decisions; writable workers only after exact owner approval and lease acquisition; and named manual sessions whenever provider features cannot preserve authority or independence.

Do not ask again for each operation. Ask again only when the mode is unavailable, capabilities materially change, the owner requests another mode, a writable operation needs an uncovered choice, or required independence cannot be guaranteed.

Provider features are execution adapters only. A review command, background worker, subagent, job, or future equivalent cannot grant authority, prove independence, approve scope, acquire a writable lease, or authorize a lifecycle transition.

## Operation dispatch and authority envelope

Every dispatched operation receives a complete [Authority Envelope](../templates/authority-envelope.md). The envelope, not a provider command or conversation, determines authority.

An operation has one of these states: `PLANNED`, `DISPATCHED`, `RUNNING`, `RETURNED`, `ACCEPTED`, `REJECTED`, `INTERRUPTED`, or `STALE`.

If the owner reports that an operation has started elsewhere, record it as `DISPATCHED` or `RUNNING`, bind the available worker/session reference, and stop preparing, performing, or redispatching that operation. The only next action is to await or receive its authorized handoff. If no stable provider identifier exists, issue and persist a durable descriptive assignment token. Recovery uses repository state and returned evidence, never chat history.

A generic review instruction without an authority envelope is unassigned commentary. It grants no write authority, is not independent acceptance, cannot close a finding, cannot replace main-audit revalidation, and cannot change writable ownership.

## Single writable lease

At most one uncommitted writable batch may own a target repository/worktree at a time. A writable operation may start only after both:

1. the owner has approved its exact product-change scope; and
2. the coordinator has acquired the target's single writable lease.

The active batch binds:

- target repository/worktree identity;
- baseline and current observed snapshots;
- exact approved finding IDs and batch boundary;
- allowed and denied paths/actions;
- active role and current writable owner;
- lease identity and state;
- owned changed paths;
- expected unrelated paths;
- required fix, documentation/localization, validation, and commit handoffs;
- current blocker;
- exactly one next operation.

The lease belongs to the coherent batch, while `writable owner` names at most one currently authorized writer. A fix implementer may return control and the coordinator may transfer the same batch lease sequentially to an independently authorized documentation or localization writer. No two writers may hold it concurrently, and a transfer cannot expand the batch's approved scope.

The lease remains active while its batch owns uncommitted changes, including during read-only validation and an awaiting-commit state. It is released only when the exact batch changes reach their authorized commit/no-change checkpoint, are explicitly and safely withdrawn under owner authority, or move through an authorized isolated-worktree integration transition. A validator never acquires write authority merely by receiving the lease identity.

Before acquisition, transfer, or release, observe the repository again. Stop on ambiguous ownership, unexpected path movement, a conflicting lease/batch, an unrecognized dirty path, or a stale baseline/handoff.

## Candidates discovered during writable work

A fix or writer records a newly observed concern as an unadmitted candidate in its returned handoff. It does not assign an ID, broaden its authority, or launch another writable batch.

The coordinator returns the candidate to the main audit and chooses exactly one route:

1. **Amend the active batch** only when the candidate is a genuine prerequisite. Stop before editing expanded scope, document the dependency and exact amended boundary, obtain renewed owner approval, then continue as the same coherent batch and lease.
2. **Queue the candidate** until the active batch completes its validation and commit/no-change checkpoint and releases the lease.
3. **Use an isolated target/worktree** only with a separate target identity, independent baseline and authority, its own writable lease, and an explicit later integration transition authorized before integration.

Starting a second writable batch in the same dirty worktree is forbidden even if the candidate has received owner approval. Approval makes scope eligible; it does not displace an existing lease.

## Documentation and localization routing

When a fix triggers documentation or localization work, the coordinator invokes that workflow's separately authorized writer and validator operations. The owner receives one consolidated status and next action. The owner does not route among the fix implementer, writer, validator, and main audit.

Same-worktree writers operate sequentially under the active coherent batch lease and their own exact authority envelopes. Their canonical workflow statuses remain owned by their independent validators. A returned documentation/localization result is evidence for the main audit; it does not self-accept or close the audit batch.

## Gate truth and attribution

Record three separate layers:

1. **Focused evidence** for one finding or coherent batch.
2. **Complete package gates** required by package policy.
3. **Area, commit-checkpoint, and closure eligibility** derived only after all required evidence and handoffs are satisfied.

When a complete gate is already known to fail because of an active batch path or a separately identified inherited/unrelated path, record once: command/gate ID, observed snapshot, failing evidence, owning batch/path, and invalidation condition. Do not rerun the unchanged known-failing gate until its command, relevant snapshot, blocker, or required environment changes. Do not attribute that failure to a newly focused finding.

The independent validator may record a finding correction as behaviorally accepted when its exact diff, supported reproduction or invariant, regression sensitivity, negative cases, focused evidence, scope, and cleanup all pass, and the complete-gate failure is proved to be external to that correction. The finding may be marked `Done` with an explicit gate-blocked note. The area, lease release, commit checkpoint, audit closure, and package/release eligibility remain blocked until every required complete gate passes or the governing workflow records an explicit disposition that its release contract permits. This exception never converts a failed mandatory release gate into success.

## Canonical coordination state and recovery

Use the `Audit coordination` section in the existing pre-release or post-release lifecycle record. It is not a second tracker. It records:

- workflow/run and target identity;
- current phase;
- provider capabilities and persisted execution mode;
- active operation and assignment reference;
- active batch or none;
- writable owner or none;
- exact baseline and current snapshots;
- approved scope and owned paths;
- expected unrelated paths;
- returned handoffs;
- pending candidates;
- known gate blockers;
- last accepted transition;
- exactly one next action;
- one recovery instruction.

The section records declarations and observed state. It does not authenticate actors or create proof.

After interruption, compaction, lost conversation, or unavailable execution, the owner may say `Continue PCW.` The coordinator must:

1. read the complete canonical coordination section, tracker, relevant finding details, and returned handoffs;
2. observe the exact target repository/worktree and compare it with recorded ownership and snapshots;
3. reject stale handoffs, conflicting batches, ambiguous owned paths, or unexpected movement;
4. preserve an already dispatched/running assignment without duplicating it;
5. emit the same one next action, or a single stop/reconciliation action when current state invalidates it;
6. provide one complete named recovery prompt if a new execution context is required.

Conversation history is never a recovery dependency.

## Simple-path proportionality

A small approved fix with no overlapping batch still uses an envelope and lease, but needs no extra owner routing: acquire once, dispatch the fix, receive its handoff, dispatch independent read-only validation, pass required gates, and route the commit/no-change checkpoint. The coordination section may express this in compact rows. Ceremony may not replace evidence, but empty queues and absent blockers do not require invented checkpoints.
