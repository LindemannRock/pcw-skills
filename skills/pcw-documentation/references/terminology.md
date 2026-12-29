# Terminology

Use these terms consistently in records, prompts, examples, and revalidation.

## Roles and sessions

**Writer authority record**
The immutable capability record that freezes the baseline, mode, scope, path permissions, required evidence, completion policy, and expansion boundary before writer execution. It is external to writer execution and may be issued by an owner or system, including the main validator acting in a distinct pre-write authority capacity. Once writer work starts, neither writer nor validator may retroactively change or expand it; material change requires a new authority record and checkpoint. Publication, deployment, synchronization, staging, and commit permission remain separate authority.

**Discovery session**
A source-first, read-only session for authoritative source. It inventories source and documentation, maps coverage, records gaps and uncertainty, and may update only explicitly authorized workflow records. It cannot edit authoritative source or documentation content unless it separately enters an authorized writer session.

**Documentation writer**
A writable session limited to explicitly authorized documentation, metadata, and asset paths. It may correct a bounded approved class of gaps, run permitted checks, and return a handoff. It cannot edit authoritative source, alter authority, change lifecycle disposition, mark documentation current, publish, or accept its own work.

**Main validator**
The role or system that independently revalidates writer output. It may also have issued the frozen writer authority earlier in a distinct pre-write capacity, but it must remain independent from writer execution and cannot retroactively expand that authority. It reviews the actual transition, source mapping, changed pages, evidence, independent review records, exclusions, and residual gaps. It alone advances canonical documentation lifecycle state. It does not repair rejected work in the same revalidation session.

**Trigger transition**
The complete source or product change from `S0` to `S1`, acquired from its owning workflow with that workflow's authority and provenance. Documentation maintenance consumes it read-only to invalidate exact dependencies; it cannot invent, authorize, or rewrite the trigger.

**Correction transition**
The separate documentation-writer change from `S1` to `S2`. Its new writer authority is anchored exactly to `S1`, denies authoritative-source paths, and permits only bounded documentation changes and evidence. Independent currentness validation is anchored to `S2` and requires source truth to remain unchanged from `S1` through `S2`.

## Source and documentation objects

**Authoritative source**
A declared truth-bearing input for documented behavior. It may include code, schemas, interfaces, product specifications, configuration, UI definitions, generated contracts with a verified source, or another explicitly governed source.

**Witness**
Material that may help discovery but cannot establish truth alone. Existing documentation, README files, examples, changelogs, comments, screenshots, and prior lifecycle records are normally witnesses until checked against authoritative source.

**Source inventory**
The finite list of included authoritative source units, their ownership, source kind, dependency selectors, exclusions, and review state for a snapshot.

**Documentation inventory**
The finite list of documentation pages, navigation/manifest files, metadata, examples, and shipped media in scope, including audience, purpose, status, and ownership.

**Coverage row**
A traceable relationship from one source capability or contract to its documentation home. It identifies audience, primary home, supporting homes, required depth, current evidence, and gap or deferral state.

**Primary home**
The page where an audience should first find the complete usable explanation of a capability or contract.

**Supporting home**
A secondary page that summarizes, cross-references, contextualizes, or demonstrates material whose primary explanation lives elsewhere.

**Gap**
A verified mismatch or missing requirement within the declared documentation contract. Gaps may be blocking or non-blocking according to the frozen completion policy. A gap is not a software-audit finding and has no release severity by default.

**Deferred item**
A known, intentionally undocumented or postponed coverage row with a reason, governing decision, safeguards where needed, and an exact revisit trigger. Deferral does not count as coverage.

## Completion axes

**Accuracy**
Documented statements, examples, UI descriptions, defaults, limits, and outcomes agree with authoritative source.

**Completeness / coverage**
Every required source capability and audience obligation has an appropriate primary home, with supporting homes where necessary, or an explicit non-covered disposition.

**Audience usefulness / readability**
The declared audience can find prerequisites, understand concepts, complete supported tasks, distinguish constraints, and recover from expected errors without repository-private knowledge.

**Navigation, link, and media integrity**
Navigation, manifests, anchors, internal links, references, and shipped media resolve and match their intended destinations. Broken shipped media is a blocking defect.

**Examples and commands**
Applicable examples and commands are source-consistent, safe, complete enough to use, and verified by execution or bounded independent review appropriate to their contract.

**Metadata and version coherence**
Titles, identifiers, versions, compatibility statements, navigation metadata, ownership fields, and generated manifests agree with the documentation set and source snapshot.

**Illustration status**
A separate readiness state for desired screenshots, diagrams, captures, or other illustrative enhancement. It does not change semantic documentation currentness unless the authority explicitly makes an illustration required. A broken shipped image remains a navigation/media-integrity failure, not an illustration backlog item.

## Lifecycle states

**Documentation current**
A binary lifecycle claim recorded only as `documentation-current: true` for one exact result snapshot after independent revalidation shows every required axis current and no blocking gap open.

**Not current**
At least one required axis is failed, stale, unverified, indeterminate, or blocked, or an open blocking gap exists.

**Partial**
A finite declared slice was reviewed but some included or required scope remains unchecked. Partial status must name unchecked source, pages, audiences, axes, and seams. It cannot be restated as current.

**Eligible for revalidation**
The declared transition satisfies its machine-evaluated authorization and evidence contract. It is not documentation approval or currentness.

**Invalidated claim**
A previously current inventory, coverage, page, navigation, policy, or lifecycle claim whose exact dependency selector matched a changed path.
