# Audit Operation Authority Envelope — OPERATION_ID

The coordinator freezes this envelope before dispatch. Provider commands and conversation context cannot add authority.

## Identity and role

- **Workflow/run identity:**
- **Operation identity:**
- **Assigned role:**
- **Provider worker/session reference:** Stable identifier / descriptive assignment token / none
- **Result recipient:** Coordinator identity or durable return location

## Target and snapshots

- **Target repository/worktree:** Portable target identity plus process-local location
- **Baseline snapshot:**
- **Current observed snapshot:**
- **Staleness conditions:** Exact source, handoff, capability, or ownership changes that stop the operation
- **Recovery conditions:** Required fresh observations and records

## Product authority

- **Approved finding IDs:** None for read-only discovery / exact IDs
- **Approved batch:** None / BATCH_ID and owner approval reference
- **Authority:** Read-only / writable
- **Allowed paths/actions:**
- **Denied paths/actions:**
- **Writable lease identity:** None / LEASE_ID
- **Required evidence and gates:** Focused / complete package / manual / handoff evidence

## Boundary

- **Required returned handoff:**
- **Stop condition:**
- **Prohibited lifecycle transitions:** Finding admission/approval, self-acceptance, canonical status changes, commit, closure, publication, release, or exact narrower list
- **Expected unrelated paths:** None / exact paths to preserve

The assigned operation must stop and return to the result recipient when the envelope is stale, scope would expand, path ownership is ambiguous, the lease is absent or conflicting for writable work, or the stop condition is reached.
