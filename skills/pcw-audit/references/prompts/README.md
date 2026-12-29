# Audit Session Prompts

The owner uses [coordinate-audit.md](coordinate-audit.md) as the stable visible lead for start, continuation, and recovery. The coordinator selects and dispatches one operation prompt at a time with a frozen [Authority Envelope](../templates/authority-envelope.md). Replace every uppercase placeholder before use. Each prompt contains the operational authority boundary for its operation and points to the fuller packaged standard.

| Phase | Prompt | Product writes? | Canonical status writes? |
|---|---|---:|---:|
| Coordinate, dispatch, and recover | [coordinate-audit.md](coordinate-audit.md) | No | Coordination section only |
| Start and contract | [start-audit.md](start-audit.md) | No | Audit record only |
| Continue read-only discovery | [continue-discovery.md](continue-discovery.md) | No | Audit record only |
| Present/record owner decision | [owner-review.md](owner-review.md) | No | Audit record only after explicit decision |
| Implement approved batch | [run-approved-fix.md](run-approved-fix.md) | Approved paths only | No |
| Independently revalidate | [revalidate-fix.md](revalidate-fix.md) | No | Main audit only |
| Verify exact commit | [verify-owner-commit.md](verify-owner-commit.md) | No | Main audit only |
| Final seams and closure | [final-seams-and-closure.md](final-seams-and-closure.md) | No | Main audit only |

Never combine audit discovery, fix implementation, and fix acceptance in one role. Separate conversations, managed workers, jobs, agents, or human checkpoints are execution adapters; they receive the same authority envelopes and return to the coordinator. The owner is never the session router.
