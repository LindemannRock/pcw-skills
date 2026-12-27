# Truth and Candidate Standard

## Configurable truth order

The adoption profile declares truth inputs and a context-sensitive precedence order. Possible inputs include:

- approved product specifications;
- source messages and message schemas;
- supported static and declared dynamic call sites;
- locked terminology, register, product-voice, and convention decisions;
- locale grammar and plural/message-format rules; and
- ownership and shared-resource policy.

No universal order is imposed. Each rule states its context, owner, effective scope, and conflict resolver. A higher-ranked input outside its declared context does not override a lower-ranked applicable input.

Existing translations, translation memory, peer projects, automated suggestions, drift reports, rejected-form scans, and prior audits are witnesses or hypotheses. Frequency, consistency, or age does not make them authoritative.

Conflicting authorities, missing source support, ambiguous context, product-voice choices, new shared terminology, and shared-resource ownership decisions remain on HOLD pending a governing decision or new authority.

## Mandatory candidate classification

Classify every candidate before editing:

1. `source-verified-local-fix`: authoritative meaning, context, ownership, and existing policy prove one in-scope local correction.
2. `context-allowed-difference`: the difference is justified and preserved with evidence.
3. `needs-source-verification`: source, caller, schema, dynamic lookup, context, or ownership proof is incomplete.
4. `needs-policy-or-authority-decision`: correction would choose or change voice, terminology, convention, shared ownership, public meaning, locale profile, or scope.

Drift, rejected-form, orphan, count, peer, and consistency output is a hypothesis list. It must never be fed directly to a writer as an apply list.

## Orphan proof

Deletion requires proof of zero supported callers across the complete declared analyzer boundary. The proof records static call forms, aliases, generated mappings, fallback rules, runtime registries, templates/configuration, and every declared dynamic lookup mechanism. If one declared mechanism is not analyzable or checked, report partial/unchecked or needs-source-verification. Do not use absence from one search as deletion authority.

## Source contradictions

A localization workflow never repairs product/source truth incidentally. If source messages, schemas, call sites, specifications, or locked decisions conflict, preserve the evidence, identify affected candidates and locales, and stop for the owning workflow. A later supplied trigger may restart change-triggered maintenance.
