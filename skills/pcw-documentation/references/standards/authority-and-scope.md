# Authority and Scope Standard

## Required authority record

Before discovery or editing, an owner or system records a frozen writer authority. The main validator may issue it in a distinct pre-write authority capacity before delegating to a separate writer. Record:

- authority ID and governing role;
- exact baseline content snapshot;
- mode: `review-only`, `authorized-update`, `create`, or `change-triggered`;
- finite authoritative-source and documentation inventories or their bounded discovery roots;
- included audiences, completion axes, variants, and source-to-documentation seams;
- allowed and denied path selectors and allowed actions for every writable role;
- required automated and independent semantic-review evidence IDs;
- explicit exclusions and intentionally read-only paths;
- stop conditions, budget, and partial-report language; and
- separate publication, synchronization, deployment, staging, and commit authority.

Source paths are denied to the documentation writer by default. A source correction is a separate product-change workflow, never an incidental documentation edit.

The authority is an immutable capability external to writer execution, not necessarily to the validator identity. Once writer execution starts, the writer cannot issue authority and neither writer nor validator can retroactively expand or change the record. Material change requires a new authority record, baseline, and checkpoint. The writer remains separate from validation and cannot self-authorize or self-validate. Publication and commit remain separately authorized.

## Mode contracts

| Mode | Included work | Explicit exclusion | Stop condition | Permitted terminal claim |
|---|---|---|---|---|
| Review-only | Inventory, source-first verification, coverage mapping, gaps, deferrals, invalidation analysis | No documentation, source, metadata, or asset edits | Finite scope complete, budget reached, source ambiguity, or required access unavailable | Candidate current/not-current/partial assessment for independent validation; no lifecycle advancement and never a writer handoff |
| Authorized update | Correct existing pages, metadata, navigation, examples, and assets within a bounded approved class and path set | No new product promise, source change, shared-policy change, or unauthorized new page family | Scope complete, material expansion, conflicting truth, or failed required evidence | Eligible for independent revalidation after writer handoff |
| Create | Create a finite declared documentation set and required navigation/metadata from authoritative source | No implied undocumented product behavior or unapproved information architecture expansion | Inventory complete, missing source authority, audience/policy decision, or scope expansion | Eligible for independent revalidation after writer handoff |
| Change-triggered | Consume an owning workflow's authorized `S0` to `S1` trigger read-only, reopen exact dependencies, and when needed authorize a separate docs-only `S1` to `S2` correction | No invented source authority, combined `S0` to `S2` writer evaluation, or unrestricted whole-set rewrite | Missing trigger authority/provenance, affected dependency closure, newly discovered cross-scope impact, or incomplete change inventory | Current/not-current/partial only for the revalidated affected graph and exact `S1` or `S2` snapshot |

Every mode has a finite inventory. A time or file-count limit changes claim language, never the truth standard.

## Bounded correction classes

An initial authorization may cover a coherent correction class, such as:

- source-verified inaccurate statements within named pages;
- missing coverage rows within declared page families;
- broken internal links or shipped media references;
- navigation/manifest alignment within named files;
- metadata/version consistency;
- safe example correction within declared examples; or
- creation of the finite page set listed in the documentation inventory.

The writer does not need per-gap approval when the gap is demonstrably inside the approved class, paths, audience, information architecture, and public contract.

## Mandatory expansion stop

Stop before editing when work would:

- change authoritative source or product behavior;
- add a new product promise, audience, compatibility claim, or public contract;
- establish or change product voice, shared terminology, or organization-wide documentation policy;
- create a materially different information architecture or page family;
- alter shared templates, generators, publishing infrastructure, or cross-package navigation outside the declared boundary;
- require network access, credentials, publication, synchronization, deployment, staging, or commit;
- broaden into localization or another separately governed content workflow; or
- conflict with authoritative sources that the current authority cannot resolve.

The return records the exact expansion, supporting evidence, affected paths and audiences, smallest options, and the renewed authority required.
