# CONTEXT.md — chromodey

Chromodey is rodey's personal Chromium extension. It ships two tab shortcuts
today and is architected so new shortcuts are cheap to add.

## Glossary

| Term | Meaning |
| --- | --- |
| **chromodey** | This extension. Loaded unpacked from the build output; not published to the Web Store. |
| **command** | A shortcut's unit of work. Every command is one entry in the command registry. |
| **shortcut** | A bare key combo a user presses. Chromodey only ships `Shift+W` and `Shift+D` today. |
| **pop-out** | The `Shift+W` command: move the current tab into its own window. |
| **duplicate** | The `Shift+D` command: clone the current tab adjacent to it (Chrome's `tabs.duplicate`). |
| **command registry** | `lib/commands.ts`: the single source of truth mapping a key combo to a message. Pure and unit-tested. |
| **editable guard** | A rule on each command: ignore the keydown while focus is in an input, textarea, or contenteditable region so typing still works. |
| **content script** | Runs in the page (`<all_urls>`), listens for keydown, sends a message to the service worker. Cannot touch `chrome.tabs`/`chrome.windows`. |
| **service worker** | The MV3 background. Owns all tab/window mutations; dispatches messages to handlers by type. Ephemeral — no in-memory state is relied upon. |

## Message flow

1. User presses `Shift+W` (or `Shift+D`) on a regular web page.
2. The content script matches the keydown against the registry, checks the
   editable guard, and sends `chromodey:pop-out` / `chromodey:duplicate-tab`
   via `runtime.sendMessage`.
3. The service worker looks the message type up in its handler table and runs
   the tab action.

## Where shortcuts do not fire

- While typing in a text field (by design).
- On `chrome://` pages, the new tab page, and the Chrome Web Store — content
  scripts cannot run there (deliberate; no `chrome.commands` fallback, see
  ADR-0001).

## Decisions

See `docs/adr/`:

- **ADR-0001** — content-script `keydown` capture instead of `chrome.commands`
  (bare `Shift` combos are impossible there).
- **ADR-0002** — the command registry + service-worker message dispatch.
- **ADR-0003** — popping out a window's last tab keeps the window alive on a
  fresh new-tab page.
