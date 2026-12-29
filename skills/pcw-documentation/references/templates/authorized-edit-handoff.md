# Authorized Documentation Edit Handoff — HANDOFF_ID

## Frozen writer authority

- **Authority ID:**
- **Issuer and pre-write capacity:** Owner / system / main validator before delegation
- **Authority checkpoint/reference:**
- **Mode:** Authorized update / Create / Change-triggered
- **Baseline snapshot:**
- **Trigger transition reference (`S0` to `S1`), when change-triggered:** None / owning workflow authority and provenance
- **Correction transition:** Baseline `S1` to result `S2` / not applicable
- **Expected starting repository state:**
- **Authorized correction classes:**
- **Authorized coverage rows/gaps:**
- **Allowed typed path selectors:**
- **Denied typed source/protected selectors:**
- **Allowed actions:** Add / Modify / Delete — exact list
- **Required evidence IDs:**
- **Required independent review:**
- **Declared audiences and axes:**
- **Explicit exclusions:**
- **Expansion stop conditions:**
- **Publication/sync/deploy/stage/commit authority:** Not granted / separate reference

This authority is external to writer execution and immutable after writing starts. A material change requires a new authority record and checkpoint; the writer cannot self-authorize or self-validate.

## Writer reconfirmation

- **Starting snapshot and worktree verified:**
- **Authoritative source reread:**
- **Source snapshot at writer start (`S1` when change-triggered):**
- **Source snapshot at writer result (`S2` when change-triggered):**
- **Source unchanged during writer work:** Yes / No — No rejects handoff
- **Source truth still supports correction:** Yes / No — return reason
- **Material expansion discovered:** None / exact renewed authority required
- **Unrelated changes preserved:**

## Writer return

- **Result snapshot/candidate identity:**
- **Changed documentation/metadata/assets paths:**
- **Source paths changed:** None required
- **Correction summary by coverage row/gap:**
- **Proposed canonical inventory/coverage/gap/matrix deltas:** None / exact proposals for validator review
- **Primary/supporting homes preserved:**
- **Navigation/metadata/assets updated:**
- **Generated outputs:** None / authorized generator and result
- **Automated evidence records and result snapshots:**
- **Requested semantic accuracy review:**
- **Requested coverage classification review:**
- **Requested audience usefulness review:**
- **Preview/temp/browser/process resources created:** None / exact owned resources
- **Cleanup confirmation:**
- **Unresolved gaps/blockers:** None / exact list
- **Scope deviations:** None / exact return without implementation
- **Writer changed lifecycle disposition:** No required
- **Writer changed canonical workflow records:** No required
- **Writer self-certified currentness:** No required
- **Eligible for independent revalidation claimed:** Kernel result only / not evaluated

The writer stops after this return. It does not update canonical currentness or approve its work.
