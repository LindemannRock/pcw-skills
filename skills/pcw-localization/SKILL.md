---
name: pcw-localization
description: Use first for software translation and localization tasks, including “are our translations ready?”, checking locale files, translating UI messages and rechecking changes to keys or how messages are used. Works with or without PCW.
---

# Software localization

Use the project’s adopted method first. For a new project, propose the [bundled workflow](references/workflow.md) and identify missing owner decisions. For formal work under that method, read it and its required references before starting. For a scoped question, load only relevant guidance.

For planning or review, read [Select applicable criteria](references/workflow.md#select-applicable-criteria). Separate adopted requirements, proposals and unknowns. For mixed requests apply each relevant skill within its scope.

PCW is optional. Confirm the approved client’s local node_modules/.bin/pcw resolves to the expected @lindemannrock/pcw package and pinned version. Use that binary with status --json and --target DIR for a separate checkout. If none is identified, continue from local evidence and report certificate coverage as unknown. Do not probe a global command, fetch tools or initialize history.

For an audit or status question, stay read-only. Find the project's localization method and current assignment. Read required guidance first. Identify the revision, authoritative messages, callers, resource owners, required locales and exclusions. Follow the project's precedence rules for context and terminology. Treat peer translations as clues. Pause disputed decisions and identify the missing authority.

Check structure against the resource format. Compare actual keys, placeholders, markup, escaping, plural forms and supported call sites as applicable. Check locale resolution and fallback where required. Equal counts can hide missing keys. Report untested paths and distinguish a failed check from a tool that could not run.

Assess meaning separately in context. Check intent, audience, terminology and language conventions. Identify which messages have current independent language review. A structural pass cannot establish translation quality.

Before editing, classify each issue and confirm the authorized baseline, locales, keys and actions. Change only approved resources. Return source, shared or policy issues to their owners. Preserve unrelated work and hand off the exact changes, checks and remaining gaps for independent review. Never approve your own translations or assume permission to publish.

On resumption, compare messages, callers, resources and governing decisions with the reviewed inputs. If connected to PCW, check live certificate coverage. Retain unaffected evidence. Lead with the verdict for the requested scope, affected keys and locales, reasons and next action. Keep partial coverage explicit.
