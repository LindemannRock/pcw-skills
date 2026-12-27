# Source and Coverage Standard

## Source-first discovery

For every included capability or contract:

1. Identify its authoritative source and ownership.
2. Read the current supported inputs, outputs, defaults, limits, variants, errors, and lifecycle behavior.
3. Identify declared audiences and the task or understanding each audience needs.
4. Locate the primary documentation home and any supporting homes.
5. Compare witnesses against source rather than copying them as truth.
6. Record evidence, uncertainty, gaps, and dependencies in the coverage map.

Existing documentation, README material, examples, comments, screenshots, changelogs, and prior records may guide discovery. None is sufficient truth without a declared authority relationship.

## Inventories

The source inventory must be finite and identify:

- stable source-unit ID;
- path or non-file source identifier;
- source kind and owning authority;
- included/excluded state and reason;
- source-backed contract summary and evidence references;
- relevant variants, defaults, limits, errors, and lifecycle behavior;
- audience and documentation obligation;
- exact dependency selectors where file-backed;
- unresolved uncertainty;
- last reviewed snapshot and status; and
- downstream pages or coverage rows.

The documentation inventory must include pages, navigation/manifest files, metadata records, runnable examples, and shipped media that participate in the declared contract. Each row records its purpose, audience, primary/supporting role, dependencies, lifecycle status, and illustration status where applicable. The page verification matrix covers both content pages and shipped assets through its explicit unit kind.

Generated documentation is inventoried with its authored source and generation boundary. Do not hand-edit generated output unless the declared product contract explicitly makes it authoritative.

## Coverage map

Each required source capability has one coverage row per materially different audience obligation. A row records:

- source-unit and capability IDs;
- declared audience;
- required depth and user outcome;
- primary home;
- supporting homes;
- relevant examples, commands, media, and metadata;
- accuracy and coverage evidence;
- state: covered, gap, deferred, intentionally undocumented, or unchecked;
- dependency selectors and invalidation triggers; and
- governing decision for any non-covered state.

Multiple pages do not automatically mean duplicate coverage. Primary and supporting homes must be explicit so maintenance has one canonical content owner.

## Deferred and intentionally undocumented items

A deferred or intentionally undocumented row must record:

- exact capability and audience;
- reason and governing authority;
- current safeguard or discoverability consequence;
- whether the item blocks currentness under the frozen contract;
- revisit trigger, such as a source change, audience expansion, support incident, version threshold, or policy decision; and
- dependent claims that reopen when the trigger fires.

Deferred items never silently count as covered. When a trigger fires, the item becomes open and invalidates dependent currentness until revalidated or explicitly redisposed.

## Gap records

A gap record proves a concrete documentation-contract mismatch. It includes source evidence, affected audience, axis, page or missing home, impact on supported use, smallest correction class, dependencies, required automated checks, required independent semantic review, and blocking status under the frozen policy.

Do not import software-audit severity or finding-admission semantics. Documentation gaps are governed by coverage and currentness, not speculative product-defect archaeology.
