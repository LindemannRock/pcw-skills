# Coverage and Semantics Standard

## Locale coverage states

The adoption profile assigns each locale or bounded locale/resource slice one state:

- `required`;
- `optional`;
- `intentionally-excluded` with governing reason and revisit trigger;
- `unchecked`;
- `blocked` with exact dependency; or
- `partial` with verified and unverified boundaries.

These states are not interchangeable. Optional or excluded locales do not satisfy required coverage. A narrower verified locale/resource slice must name itself and cannot imply all-locale completion.

## Structural obligations

Apply only obligations declared for the resource format and analyzer boundary. They may include:

- parsability and schema conformance;
- exact message/key identities and normalized duplicate policy;
- required set, ordering, and section rules;
- source references and ownership;
- placeholders, interpolation tokens, markup, escaping, and control-token preservation;
- plural, select, gender, or message-format syntax;
- link and asset integrity; and
- supported static and declared dynamic call-site coverage.

Matching key counts alone is insufficient. Equal counts can hide different identities, duplicates, unsupported callers, malformed syntax, lost placeholders, wrong ownership, or semantically incorrect values.

## Semantic obligations

Each applicable message/locale/context row independently assesses:

- meaning and functional intent;
- terminology in context;
- grammatical correctness and naturalness;
- formality/register and locale policy;
- product voice;
- placeholder/token placement where meaning is affected;
- audience usefulness; and
- semantic completeness within the declared source/analyzer boundary.

Automated checks may assist but cannot alone prove these claims. Independent semantic review evidence must identify reviewer capability (human or automated system), source/context inputs, locale/scope, result snapshot, conclusion, uncertainty, and retained evidence.

## Analyzer limits

Automated call-site coverage and orphan conclusions apply only inside the frozen analyzer boundary. Unsupported dynamic construction, runtime lookup, generated maps, external consumers, or excluded repositories must be listed as blind spots. Without declared support, complete dynamic-call-site proof is unavailable and affected claims remain partial, unchecked, blocked, or needs-source-verification.
