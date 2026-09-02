# ADR-0003: Popping out a last tab keeps its window alive

- Status: accepted
- Decided: 2026-09-02

## Context

When a window's only tab is moved into a new window, Chrome closes the old
window. The confirmed behaviour for `Shift+W` is the opposite: a single-tab
window should survive, showing a fresh new-tab page.

## Decision

`popOutActiveTab` (in `lib/tab-actions.ts`) checks how many tabs the source
window has. If it holds more than one, the active tab is moved with
`windows.create({ tabId })` and the window keeps its other tabs. If it holds
exactly one, a placeholder tab is created in that window first, then the
original tab is moved out; the source window survives with the placeholder
(new-tab page).

## Consequences

- Popping out never destroys a window, even a lone-tab one.
- The moved tab ends up in a new focused window; the placeholder remains in the
  original window position.
- Ordering of window operations matters: the placeholder must be created before
  the tab is moved, because the source window is destroyed the moment its last
  tab leaves.
