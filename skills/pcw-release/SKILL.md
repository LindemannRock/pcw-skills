---
name: pcw-release
description: Use first for software release requests, including “can we ship?”, release readiness, preparing a release, resuming an interrupted release and verifying published artifacts. Works with or without PCW.
---

# Software release

For a readiness question, inspect read-only. Find the project's release policy, current owner decision and records. Read required guidance and evidence before acting. Identify the operation, selected targets, exclusions and permitted actions. Follow local names, stages and record locations. If no method exists, propose a minimal checklist and ask for missing decisions before claiming readiness.

Match the intended source revision, dependencies, version and artifact digests to the candidate under review. Distinguish projected versions from confirmed ones. Check applicable gates, compatibility, independent validation and artifact provenance against that candidate. Report missing, conflicting or stale evidence and the smallest recheck needed. Resolve digest conflicts with original run evidence or a fresh check. Editing a record alone cannot prove coverage. Preserve unaffected results within scope.

If connected to PCW, compare recorded certificates with live inputs. Check external inputs separately. A passing build or matching certificate alone cannot establish readiness.

On resumption, reconcile completed steps with actual repository, artifact and channel records before retrying. Pause on unexplained differences. Require explicit authority for writes, network access, signing, tagging, pushing or publishing. Never approve your own changes.

Lead with readiness for the exact candidate and selected targets, blockers and next permitted action. Keep unselected channels visible and check whether they block the selected operation. Report publication permission, actual publication and independent post-publication verification separately. Distinguish recorded results from checks you performed.
