# Localization Session Prompts

Choose one entry prompt after completing the adoption profile and freezing the applicable authority. Prompts define role boundaries; they do not create authority.

| Need | Prompt |
|---|---|
| Bootstrap a finite locale/resource set | [start-bootstrap.md](start-bootstrap.md) |
| Review and repair an existing set | [start-review-repair.md](start-review-repair.md) |
| Apply a bounded locale-only update | [start-authorized-update.md](start-authorized-update.md) |
| Respond to a supplied source/product/policy trigger | [start-change-triggered.md](start-change-triggered.md) |
| Run coverage, drift, orphan, or checkpoint analysis without edits | [start-read-only-audit.md](start-read-only-audit.md) |
| Execute a frozen writer handoff | [run-authorized-writer.md](run-authorized-writer.md) |
| Independently validate and decide lifecycle state | [revalidate-localization.md](revalidate-localization.md) |

The main validator or another owner/system may freeze authority before delegation. The writer must be a separate execution, cannot alter the frozen authority, and cannot validate itself. Publication and commit remain separate.
