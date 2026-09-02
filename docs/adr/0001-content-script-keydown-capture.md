# ADR-0001: Capture shortcuts in a content script, not `chrome.commands`

- Status: accepted
- Decided: 2026-09-02

## Context

The shortcuts must be **bare** `Shift+W` (pop-out) and `Shift+D` (duplicate).
`chrome.commands` only accepts combos that include `Ctrl` or `Alt` on most
platforms, so a bare `Shift+W` is impossible there. The confirmed alternative
is a content-script `keydown` listener on `<all_urls>`.

## Decision

Shortcuts are captured by a content script's capture-phase `keydown` listener.
Events are ignored while focus is in an editable field (input, textarea,
contenteditable) so typing capital `W`/`D` still works, and synthetic
(`!isTrusted`) events are rejected. No `chrome.commands` fallback exists.

## Consequences

- Shortcuts cannot fire on pages where content scripts can't run:
  `chrome://` pages, the new tab page, the Chrome Web Store. The popup documents
  this.
- Key combos reserved by the browser (`Ctrl+W`, `Ctrl+T`, `F12`, `Alt+Tab`)
  are unusable and are avoided.
- Content scripts cannot call `chrome.tabs`/`chrome.windows`, so the script
  only detects the keydown and sends a message; the service worker performs the
  mutation (see ADR-0002).
