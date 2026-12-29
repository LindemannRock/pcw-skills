# Minimal Sanitized Localization Example

This fictional example uses synthetic locale IDs and snapshots. The adopter profile declares `source` as the source locale, `aurora` and `ember` as required locales, and `harbor` as optional. Nothing in the workflow fixes a locale count.

## Ordinary locale-only correction

Authoritative message `export.complete` means that one export operation has finished. A supported call site and locked terminology decision provide the context. A drift scan notices a difference in `locales/aurora/messages.json`, but the scan is only a hypothesis. Source/context review classifies it as `source-verified-local-fix`; an apparent difference in `ember` is classified `context-allowed-difference` because its declared grammar requires it.

An owner/system or main validator acting in a pre-write authority capacity freezes:

- baseline `snapshot:base123` and profile digest `profile:loc456`;
- allowed path `locales/aurora/messages.json` with action `modify`;
- denied paths `product/**`, `policy/**`, and `.workflow/**`;
- required structural evidence `resource-structure` and `token-preservation`;
- required independent semantic evidence for meaning, terminology, register, and usefulness; and
- no network, source, policy, publication, stage, commit, or release permission.

A separate writer changes only the authorized locale resource. Kernel input uses:

```json
{
  "repositoryState": {
    "version": "1",
    "baselineSnapshot": "snapshot:base123",
    "resultSnapshot": "snapshot:result789"
  },
  "authorization": {
    "version": "1",
    "id": "authorization:aurora-export-fix",
    "baselineSnapshot": "snapshot:base123",
    "allowedPathSelectors": [
      {"kind": "path", "value": "locales/aurora/messages.json"}
    ],
    "deniedPathSelectors": [
      {"kind": "glob", "value": "product/**"},
      {"kind": "glob", "value": "policy/**"},
      {"kind": "glob", "value": ".workflow/**"}
    ],
    "allowedActions": ["modify"],
    "requiredEvidence": ["resource-structure", "token-preservation"]
  },
  "changeSet": {
    "version": "1",
    "baselineSnapshot": "snapshot:base123",
    "resultSnapshot": "snapshot:result789",
    "changes": [
      {"action": "modify", "path": "locales/aurora/messages.json"}
    ],
    "evidence": [
      {"id": "resource-structure", "result": "pass", "resultSnapshot": "snapshot:result789"},
      {"id": "token-preservation", "result": "pass", "resultSnapshot": "snapshot:result789"}
    ]
  }
}
```

The kernel accepts the bounded transition. It invalidates the `aurora` message/semantic claim whose dependency includes that resource and carries the unaffected `ember` coverage claim. This means only that the transition is eligible for independent localization revalidation.

The main validator then checks source/context proof, the exact value, placeholders, syntax, locale policy, independently retained semantic evidence, result binding, cleanup, and all blockers. Only that role may set binary currentness for the exact snapshots, profile digest, analyzer boundary, locales, resources, and messages.

## Change-triggered contrast

If the owning product workflow changes `product/messages.json` from `snapshot:S0` to `snapshot:S1`, localization consumes that complete authorized and provenance-backed trigger read-only. It invalidates dependent locale coverage and semantic claims.

If `aurora` needs correction, a new localization-only authority is frozen exactly at `S1`. It denies `product/**` and permits only the declared locale resource for `S1` to `S2`. Independent validation at `S2` proves source truth stayed unchanged during correction. The two manifests are never combined under localization writer authority.

If the trigger requires no locale correction, revalidation occurs at `S1`; a tool may use a coherent empty `S1` to `S1` transition but cannot invent a file change. Missing trigger authority/provenance produces stale, indeterminate, or partial status, not acceptance.

## Limits demonstrated

- Equal resource counts would not prove identical keys, token safety, caller coverage, or semantic correctness.
- An orphan candidate cannot be deleted unless the declared static and dynamic lookup mechanisms prove zero supported callers.
- A passing structural command cannot prove language quality or product voice.
- Unkeyed version-1 artifacts do not authenticate authority/provenance and are not cryptographically linked.
- No package publication, standalone distribution, or license decision follows from this example.
