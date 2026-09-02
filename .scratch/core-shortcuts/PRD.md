# PRD — core shortcuts (pop-out + duplicate)

Status: ready-for-agent (implementation done in the initial commits)
Label: prd

## Problem

Rodey wants bare `Shift+W` / `Shift+D` tab shortcuts in Chromium, plus a
foundation that makes future shortcuts one-line additions.

## Confirmed decisions

| # | Decision | Choice |
| --- | --- | --- |
| 1 | Shortcut capture | Content-script `keydown` listener; ignore events while focus is in an editable field |
| 2 | `Shift+W` | Pop out: move tab to its own window; keep a last-tab window alive on a new-tab page |
| 3 | `Shift+D` | Duplicate current tab (adjacent) via `chrome.tabs.duplicate` |
| 4 | Fallback | None — content script only; popup documents where shortcuts don't fire |
| 5 | Build tooling | WXT + TypeScript |
| 6 | Location | Single package at `/home/rodey/Projects/chromodey` |
| 7 | Package manager | pnpm 11.25.0 |
| 8 | Toolchain pin | `mise.toml`: node 26.8.1 + pnpm 11.25.0 |
| 9 | Browsers | Chromium only |
| 10 | Site scope | Content scripts on `<all_urls>` |
| 11 | UI | Icon + React + Tailwind popup, list-only (read-only, no storage) |
| 12 | Testing | Vitest unit tests for pure logic only (key matching, editable-target detection, command registry) |
| 13 | Version control | git init + conventional commits + private GitHub repo `rodeyseijkens/chromodey` |
| 14 | Repo hygiene | Ultracite + AGENTS.md, commitlint + husky, `.editorconfig`, `.vscode/`, `.scratch/`, `CONTEXT.md` + `docs/adr/` |

## Source

Confirmed in the chromodey design grill (Q1–Q17). Full source of truth:
`/tmp/kilo/chromodey-handoff.md`.
