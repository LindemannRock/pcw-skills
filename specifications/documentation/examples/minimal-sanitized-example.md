# Minimal Sanitized Documentation Example

This fictional example shows the role boundary and kernel mapping for one authorized documentation correction. Names and snapshots are synthetic.

## 1. Authority and discovery

A writer authority record is frozen before delegation by an owner/system or by the main validator acting in its distinct pre-write capacity:

- mode: authorized update;
- baseline snapshot: `snapshot:base123`;
- authoritative source: `src/commands/export.mjs`;
- documentation page: `docs/guides/export.md`;
- correction class: source-verified inaccurate or incomplete statements in the export guide;
- allowed writer paths: `docs/guides/**`, `docs/navigation.json`, and `docs/assets/**`;
- denied writer paths: `src/**` and `.workflow/**`;
- allowed actions: add and modify;
- required automated evidence: `format`, `link-integrity`, and `navigation-schema`; and
- required independent review: source accuracy, coverage classification, and audience usefulness.

Read-only discovery confirms that the source supports an `--output` option while the existing guide omits it. Existing documentation is treated as a witness; the source definition establishes the behavior.

The coverage row identifies `docs/guides/export.md` as the primary home for audience `command-user`. No product voice, navigation architecture, shared policy, or source change is required, so the gap is inside the bounded correction class.

## 2. Writer return

A separate writer updates only `docs/guides/export.md`, runs the authorized checks, cleans its temporary preview, and returns without changing lifecycle state.

The repository transition supplied to the kernel is:

```json
{
  "version": "1",
  "baselineSnapshot": "snapshot:base123",
  "resultSnapshot": "snapshot:result456"
}
```

Writer authorization is:

```json
{
  "version": "1",
  "id": "authorization:docs-export-update",
  "baselineSnapshot": "snapshot:base123",
  "allowedPathSelectors": [
    {"kind": "glob", "value": "docs/guides/**"},
    {"kind": "path", "value": "docs/navigation.json"},
    {"kind": "glob", "value": "docs/assets/**"}
  ],
  "deniedPathSelectors": [
    {"kind": "glob", "value": "src/**"},
    {"kind": "glob", "value": ".workflow/**"}
  ],
  "allowedActions": ["add", "modify"],
  "requiredEvidence": ["format", "link-integrity", "navigation-schema"]
}
```

The complete change set and result-bound evidence are:

```json
{
  "version": "1",
  "baselineSnapshot": "snapshot:base123",
  "resultSnapshot": "snapshot:result456",
  "changes": [
    {"action": "modify", "path": "docs/guides/export.md"}
  ],
  "evidence": [
    {"id": "format", "result": "pass", "resultSnapshot": "snapshot:result456"},
    {"id": "link-integrity", "result": "pass", "resultSnapshot": "snapshot:result456"},
    {"id": "navigation-schema", "result": "pass", "resultSnapshot": "snapshot:result456"}
  ]
}
```

Baseline claims are:

```json
{
  "version": "1",
  "claims": [
    {
      "id": "docs:page:export:verified",
      "state": "current",
      "snapshot": "snapshot:base123",
      "pathDependencySelectors": [
        {"kind": "path", "value": "docs/guides/export.md"}
      ]
    },
    {
      "id": "docs:source-inventory:reviewed",
      "state": "current",
      "snapshot": "snapshot:base123",
      "pathDependencySelectors": [
        {"kind": "glob", "value": "src/**"}
      ]
    }
  ]
}
```

## 3. Kernel meaning

The kernel decision is `accept` because the transition is in the writer's scope and all required automated evidence passes at the result snapshot.

It reports:

- `docs:page:export:verified` as invalidated because its page changed; and
- `docs:source-inventory:reviewed` as carried forward because no declared source dependency changed.

The lifecycle record remains:

```text
documentation-current: false
eligible-for-independent-revalidation: true
reason: changed page axes require independent review
```

Kernel acceptance does not prove that the new description is accurate, covers the right audience need, or is readable.

## 4. Independent revalidation

The main validator independently:

1. confirms `src/**` and protected workflow records did not change;
2. checks the revised option, default, example, and constraints against authoritative source;
3. confirms the source-to-page coverage row and primary home;
4. reviews usefulness for the declared audience;
5. verifies format, navigation, links, and shipped media at `snapshot:result456`;
6. confirms preview cleanup and unrelated-work preservation; and
7. records a new page verification claim anchored to the result snapshot.

Only then may the validator record `documentation-current: true` for `snapshot:result456`, assuming every other required axis and coverage row in the declared scope is current and no blocking gap remains. Publication and commit remain separately authorized actions.

## Change-triggered source contrast

If an owning product workflow changes `src/commands/export.mjs` from `snapshot:S0` to `snapshot:S1`, documentation maintenance first consumes that complete trigger transition read-only with the product workflow's own authority and provenance. The source change invalidates the dependent export coverage and source-accuracy claims. The documentation workflow does not approve or recreate that source authority.

If the invalidation requires a guide correction, a new writer authority is frozen at `snapshot:S1`. It denies `src/**`, allows only the declared documentation paths, and governs a separate docs-only transition from `snapshot:S1` to `snapshot:S2`. Independent validation at `snapshot:S2` verifies that source truth was unchanged between `S1` and `S2`. The two manifests are never combined as `S0` to `S2` under the source-denied writer authority.

If the authorized trigger itself contains docs-only changes and no additional correction is needed, the affected graph is independently revalidated directly at `S1`. No writer transition is invented; tooling that requires one may use only a coherent no-change `S1` to `S1` record with an empty manifest and result-bound evidence. Missing trigger authority/provenance cannot be converted into acceptance: unbound transitions are indeterminate, known affected claims awaiting valid review remain stale, and an incomplete impact graph is partial.

## Failure contrasts

- If the writer also changes `src/commands/export.mjs`, the kernel rejects the source path as outside and denied.
- If `link-integrity` is absent, its evidence status is missing.
- If it exits ordinarily nonzero, its evidence status is failed.
- If its passing record is bound to `snapshot:base123`, its evidence status is stale.
- If the evidence runner times out or cannot clean its process group, no `link-integrity` evidence record exists; that runner failure is recorded separately.
- An unkeyed evidence or evaluation artifact does not authenticate the authority, execution, or validator, and the two artifacts are not cryptographically linked.
