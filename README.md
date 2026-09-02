# chromodey

Rodey's personal Chromium extension — bare tab shortcuts with a foundation for
growing more.

## Shortcuts

| Keys | Action |
| --- | --- |
| `Shift+W` | Pop the current tab out into its own window. Keeps a lone-tab window alive on a new-tab page. |
| `Shift+D` | Duplicate the current tab next to the original. |

Shortcuts fire on regular web pages only — they're ignored while typing in text
fields, and can't fire on `chrome://` pages, the new tab page, or the Web
Store. The popup (toolbar icon) shows the same list.

## Development

Prerequisites: the toolchain pinned in `mise.toml` (node 26.8.1, pnpm 11.25.0).

```sh
pnpm install
pnpm dev       # dev build with HMR
pnpm build     # production build to .output/chrome-mv3
```

Load unpacked: open `chrome://extensions`, enable developer mode, and load
`.output/chrome-mv3`.

## Architecture

- Content script (`entrypoints/content.ts`) — capture-phase `keydown` on
  `<all_urls>`; matches the event against the command registry and forwards it.
- Command registry (`lib/commands.ts`) — pure, unit-tested single source of
  truth: combo → message → popup row. Adding a shortcut is one registry entry,
  one service-worker handler, and (via the registry) one popup line.
- Service worker (`entrypoints/background.ts`) — owns all tab/window mutations;
  dispatches handlers by message type. Stateless (MV3).
- Popup (`entrypoints/popup/`) — React + Tailwind, list-only, read-only.

See `CONTEXT.md` and `docs/adr/` for the domain model and confirmed decisions.

## Verification

```sh
pnpm lint        # ultracite check
pnpm format      # ultracite fix
pnpm type-check  # tsc --noEmit
pnpm test        # vitest run
```

Conventional commits are enforced by commitlint via husky.
