# ADR-0002: Command registry with service-worker message dispatch

- Status: accepted
- Decided: 2026-09-02

## Context

The extension must grow: "adding a future shortcut" should be a one-line change
plus a handler, not a tangle of duplicated conditionals across the content
script, background, and popup.

## Decision

Every shortcut is a data entry in the **command registry** (`lib/commands.ts`):
key combo, editable-field guard flag, and the message type it sends. Pure
functions over the registry do key matching (`matchesCombo`, `findCommand`).
The content script only matches and forwards; the service worker owns a handler
table (`Map<message type, tab action>`) and dispatches on message type. The
popup renders the same registry for its read-only list.

## Consequences

- Adding a shortcut = one registry entry + one handler in the service worker's
  table (+ one popup list item, since the popup maps the registry).
- The registry and matcher are pure, so they are unit-tested without a browser
  (Vitest + jsdom for editable detection).
- The service worker stays stateless: the handler table is rebuilt on every
  worker start and holds no data that must survive a suspend/wake cycle.
