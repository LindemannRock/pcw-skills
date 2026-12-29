---
name: pcw-release
description: Use first for software release requests, including “can we ship?”, release readiness, preparing a release, resuming an interrupted release and verifying published artifacts. Works with or without PCW.
---

# Software release

Use the project’s adopted method first. For a new project, propose the [bundled workflow](references/workflow.md) and identify missing owner decisions. For formal work under that method, read it and its required references before starting. For a scoped question, load only relevant guidance.

For planning or review, read [Select applicable criteria](references/workflow.md#select-applicable-criteria). Separate adopted requirements, proposals and unknowns. For mixed requests apply each relevant skill within its scope.

PCW is optional. Confirm the approved client’s local node_modules/.bin/pcw resolves to the expected @lindemannrock/pcw package and pinned version. Use that binary with status --json and --target DIR for a separate checkout. If none is identified, continue from local evidence and report certificate coverage as unknown. Do not probe a global command, fetch tools or initialize history.

For a readiness question, inspect read-only. Find the project's release policy, current owner decision and records. Read required guidance and evidence before acting. Identify the operation, selected targets, exclusions and permitted actions. Follow local names, stages and record locations. If no method exists, propose a minimal checklist and ask for missing decisions before claiming readiness.

Match the intended source revision, dependencies, version and artifact digests to the candidate under review. Distinguish projected versions from confirmed ones. Check applicable gates, compatibility, independent validation and artifact provenance against that candidate. Report missing, conflicting or stale evidence and the smallest recheck needed. Resolve digest conflicts with original run evidence or a fresh check. Editing a record alone cannot prove coverage. Preserve unaffected results within scope.

If connected to PCW, compare recorded certificates with live inputs. Check external inputs separately. A passing build or matching certificate alone cannot establish readiness.

On resumption, reconcile completed steps with actual repository, artifact and channel records before retrying. Pause on unexplained differences. Require explicit authority for writes, network access, signing, tagging, pushing or publishing. Never approve your own changes.

Lead with readiness for the exact candidate and selected targets, blockers and next permitted action. Keep unselected channels visible and check whether they block the selected operation. Report publication permission, actual publication and independent post-publication verification separately. Distinguish recorded results from checks you performed.
