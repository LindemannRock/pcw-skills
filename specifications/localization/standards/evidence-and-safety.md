# Evidence and Safety Standard

## Evidence classes

Keep automated structural evidence and independent semantic evidence separate. Each record states scope, boundary, producer/reviewer capability, input/source references, result snapshot, result, limitations, and retained artifact reference.

An executable plan is externally supplied, finite, and hash-pinned where the environment supports executable identity. It uses exact arguments without an implicit shell, declared environment, closed input, bounded time/output, and no network by default. Evidence is bound to an unchanged result snapshot through pre/post capture.

## Failed check versus broken runner

An ordinary completed nonzero check creates a result-bound `fail` evidence record. A runner launch error, timeout, output-limit breach, interruption, repository mutation, capture failure, or unconfirmed cleanup is infrastructure failure and creates no check evidence record. Record the runner event separately and stop.

## Safety requirements

- Preserve unrelated changes and compare protected repository state before and after.
- Deny product/source, authority, canonical lifecycle, and out-of-scope shared resources to the writer.
- Own and clean every temporary file, process, browser profile, cache entry, preview, and generated resource on success, failure, and interruption.
- Do not include secrets, credentials, private absolute paths, raw sensitive content, or unnecessary command output in portable artifacts.
- Core local evaluation has no network dependency. Network services require separate explicit authority and cannot silently become the only retained proof.
- Do not run blanket cross-project or cross-locale rewrites. Enumerate finite roots, locales, candidate classes, and exclusions.
- Publication, staging, commit, push, deployment, release, and distribution remain outside evidence execution.

## Bounded interpretation

A passing structural check proves only its declared rule over its declared inputs and analyzer boundary. It does not authenticate authority/provenance, prove language quality, settle product voice, approve policy, establish full dynamic-call-site coverage, or advance lifecycle state.

Version-1 evidence and evaluation artifacts use unkeyed consistency checks and are not cryptographically linked. Treat them as reproducible inputs to independent validation, not authentication.
