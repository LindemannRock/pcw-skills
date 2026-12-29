# Release Workflow Prompts

These prompts preserve session and capability boundaries. Select one start prompt from the mode table, then use a separate writer and revalidation prompt where writing is authorized.

| Mode | Start prompt | Writable by default |
|---|---|---|
| Report-only readiness audit | [start-report-only-audit.md](start-report-only-audit.md) | No |
| Package release preparation | [start-package-release.md](start-package-release.md) | Only after frozen handoff |
| Prerelease or release candidate | [start-prerelease.md](start-prerelease.md) | Only after frozen handoff |
| First-public distribution preparation | [start-first-public.md](start-first-public.md) | Only after frozen handoff |
| Listing/distribution metadata-only | [start-metadata-only.md](start-metadata-only.md) | Only exact metadata scope |
| Change-triggered maintenance | [start-change-triggered.md](start-change-triggered.md) | Separate `S1`-bound handoff only |
| Post-publication verification/reproduction | [start-post-publication.md](start-post-publication.md) | No |

Execution roles:

- [prepare-positioning.md](prepare-positioning.md) is used only by the separate positioning writer for a channel-applicable positioning assignment; owner decisions remain authoritative and the writer cannot edit or validate readiness.
- [run-authorized-release-writer.md](run-authorized-release-writer.md) is used only by the separate writer after authority is frozen.
- [revalidate-release.md](revalidate-release.md) is used by the independent main validator after the writer returns.
- [authorize-publication.md](authorize-publication.md) freezes separate publication authority only after immutable readiness exists.
- [run-authorized-publication.md](run-authorized-publication.md) executes only that publication authority and writes a separate result.
- [start-post-publication.md](start-post-publication.md) verifies published state separately and cannot rewrite readiness history.

The audit, preparation, writer, and readiness-revalidation prompts do not authorize staging, commit, tag, signing, push, publication, submission, deployment, promotion, installation into shared environments, or communication. The publication prompts are usable only after separate explicit authority is frozen; prompt text alone grants no capability.
