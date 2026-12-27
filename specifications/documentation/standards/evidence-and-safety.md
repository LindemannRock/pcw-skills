# Evidence and Safety Standard

## Evidence categories

Select only categories applicable to the declared documentation set:

| Category | What automation may establish | What still requires independent review |
|---|---|---|
| Link and shipped-media integrity | Resolution, existence, anchor shape, duplicate references, bounded file checks | Whether the destination or media is the correct and useful one |
| Navigation and manifest | Parseability, membership, ordering rules, orphaned entries, identifier uniqueness | Whether the information architecture serves the audience |
| Formatting and schema | Syntax, front matter, structured metadata, style rules, generated parity | Whether content is accurate, complete, and readable |
| Runnable examples | Bounded execution result, exit status, output digest, cleanup | Whether the example teaches the right supported task and uses safe assumptions |
| Package-specific checks | Declared deterministic invariant | Any semantic claim outside that invariant |
| Source accuracy review | No command can prove this generally | Source-backed statement-by-statement review |
| Coverage classification | No command can prove required audience depth generally | Independent source-to-home classification |
| Audience usefulness | No command can prove comprehension generally | Independent task/readability review for the declared audience |

Every required evidence ID states its category, covered paths/rows, result snapshot, pass criteria, and whether it is automated or independently reviewed.

Executable evidence plans are externally supplied, versioned, bounded, and hash-pinned. A runner failure—launch, timeout, overflow, signal, interruption, executable mismatch, repository mutation, capture failure, or cleanup failure—produces no documentation-check result. An ordinary nonzero documentation check is a failed evidence record. Keep those states distinct.

## Kernel and artifact mapping

- `repositoryState.baselineSnapshot` and `resultSnapshot` identify the exact content transition.
- Writer authorization uses typed `allowedPathSelectors`, `deniedPathSelectors`, allowed actions, and required evidence IDs.
- Source selectors are denied by default even when a broader documentation selector might overlap.
- The complete change set carries the same endpoints and every changed path.
- Evidence records bind pass/fail to the exact result snapshot.
- Claims use typed dependency selectors for pages, source units, navigation, templates, policy, examples, assets, and lifecycle state.
- Kernel `accept` means eligible for independent documentation revalidation only.
- Kernel claim invalidation identifies affected prior proof; it does not decide whether revised documentation is semantically correct.

Current version-1 evidence-run and evaluation artifacts use unkeyed integrity. They are not authenticated and are not cryptographically linked to one another. Independent validation must verify the actual records and authority rather than treating possession of either artifact as approval.

## Repository and privacy safety

- Preserve unrelated staged, unstaged, and untracked work.
- Never mutate authoritative source during documentation discovery, writing, or revalidation.
- Limit reads to declared roots and supporting source needed for traceable verification.
- Bound command time, output, file counts, and generated artifacts.
- Exclude secrets, raw private paths, raw command output, credentials, personal data, and private source contents from portable proof.
- Use no network by default. Network checks require separate authority, destination limits, credential policy, privacy review, and deterministic fallback.
- Never publish, synchronize, deploy, stage, commit, or push without separate explicit authority.

## Generated resource ownership

Generated previews, caches, temporary exports, browser profiles, local servers, processes, containers, and downloaded test fixtures require exact ownership and cleanup.

Register cleanup immediately after creation. Run it on success, failure, timeout, and interruption. Confirm direct and descendant process cleanup and compare protected repository state afterward. Do not use an existing personal browser profile, shared credentials, broad deletion, or blanket cleanup that can conceal residue.

If safe verification requires a new environment, browser harness, publishing integration, or shared generator outside the authority boundary, stop and propose it as a separate prerequisite.
