# Terminology

Use these terms consistently in records, prompts, and owner reviews.

## Roles and sessions

**Owner**
The human or authorized governing group that controls product policy, scope, risk acceptance, fix approval, commits, and release decisions. An automated agent cannot become the owner merely because it was asked to audit or fix.

**Coordinator**
The one visible routing and state authority for an audit run. It reads canonical lifecycle state and exact repository observations, dispatches bounded operations, reconciles handoffs, and maintains exactly one next action. It cannot admit/approve findings, approve fixes, write product files, accept its own implementation, commit, close, publish, or release.

**Operation**
A bounded unit of role work dispatched by the coordinator with one Authority Envelope and result recipient. A conversation, job, worker, or agent is an execution transport for an operation, not its authority.

**Authority Envelope**
The frozen operation-specific statement of identity, role, target, snapshots, approved scope, read/write boundary, paths/actions, lease, evidence, result recipient, stop condition, prohibited transitions, assignment reference, and recovery conditions.

**Audit session**
A read-only product-source session that inventories scope, gathers evidence, applies the Finding Admission Gate, updates permitted audit records, and presents findings. It cannot edit product source, tests, generated assets, public documentation, translations/localizations, schemas, or application data.

**Main audit**
The continuing audit authority for a declared cycle. It owns finding admission, canonical statuses, area states, revalidation, and closure. The role may continue in a later user-visible session if the handoff preserves the contract.

**Main-audit revalidator**
The main-audit role reviewing a returned fix. It must be independent of the fix role for that change and must inspect the diff, source, tests, family sweeps, gates, handoffs, and residual risk. It does not repair rejected work.

**Fix session**
A separate, user-visible writable session authorized for an exact owner-approved batch. It reconfirms current source, traces impact, implements the smallest approved correction, verifies it, and returns a Fix Handoff. It cannot create findings or accept, defer, close, or mark them done.

**Writable batch**
One coherent owner-approved product-change scope that owns its uncommitted changed paths through validation and commit/no-change checkpoint. A newly approved candidate does not become a second batch in the same dirty worktree.

**Writable lease**
The coordinator-recorded exclusive right for one coherent batch to own uncommitted changes in one target repository/worktree. At most one current writable owner may exercise it; it may transfer sequentially among separately authorized writers without expanding scope.

**Commit checkpoint**
The point after main-audit acceptance when the owner commits the exact accepted change or explicitly authorizes an agent to do so. The checkpoint records the resulting commit identifier and verifies that audit-owned paths are clean and unmixed.

**Release decision**
An explicit owner decision to release, delay, or release with accepted follow-ups. It is not the same as audit closure and cannot be made by an agent. The audit supplies evidence and a recommendation.

## Audit objects

**Candidate**
An observed concern that has not passed admission. It has no finding ID, status, severity, or fix authorization.

**Finding**
A candidate admitted by the main audit after all required evidence is established. A finding describes a supported product defect or material release-safety/verification failure.

**Finding family**
The related implementation shapes and product capabilities that share the same root cause. Fixes must check both axes.

**Area**
A stable audit unit with one primary owner for each included file, explicit responsibilities, lenses, dependencies, and seams.

**Seam**
A contract crossing areas, packages, processes, runtimes, databases, or source/generated boundaries.

**Capability matrix**
A repeated contract mapped across variants, such as operation × backend or endpoint × permission.

**Area Fix Safety Report**
The main-audit-owned acceptance record for one fix batch or area, including baseline, impact trace, regression sensitivity, test ownership, gates, manual checks, and remaining risks.

**Evidence appendix**
Supporting analysis too detailed for the canonical lifecycle record. It cannot independently change a status, record approval, or make a closure claim.

## Status distinctions

**Audit closure** means every declared area and seam in the claimed scope is complete on an identified source snapshot. Targeted closure is not package-level closure.

**Fix acceptance** means the main audit independently accepted a returned fix. It is not complete until any required commit checkpoint finishes.

**Release blocker** is a validated issue that violates the release contract under the classification standard. An incomplete optional improvement is not automatically a blocker.

**Accepted follow-up** is a validated, non-blocking item the owner explicitly chooses to carry after release with stated safeguards, owner, and revisit trigger.

**Scope expansion** is any new finding, package, behavior, shared component, schema/data action, public contract, or material infrastructure project outside the approved contract. It requires a stop and renewed owner approval.

**Behavioral acceptance** means independent validation accepted the exact correction and focused evidence. A separately attributed complete-gate blocker may still prevent area, commit-checkpoint, closure, package, or release eligibility.

**Known gate blocker** is one exact complete-gate failure bound to a command, observed snapshot, evidence, owning batch/path, and invalidation condition. It is not rerun or attributed to another finding while those inputs remain unchanged.
