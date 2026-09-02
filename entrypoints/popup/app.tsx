import type { Command } from "../../lib/commands";
import { COMMANDS, comboKeys } from "../../lib/commands";

function KeyCaps({ command }: { command: Command }) {
  const keys = comboKeys(command.combo);
  return (
    <div className="flex shrink-0 items-center gap-1">
      {keys.map((key) => (
        <kbd
          className="rounded border border-zinc-300 bg-white px-1.5 py-0.5 font-medium font-mono text-[11px] text-zinc-700 shadow-sm dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-200"
          key={key}
        >
          {key}
        </kbd>
      ))}
    </div>
  );
}

function App() {
  return (
    <main className="w-80 bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
      <header className="flex items-center gap-2.5 border-zinc-200 border-b px-4 py-3 dark:border-zinc-800">
        <img
          alt=""
          className="h-6 w-6 rounded"
          height={32}
          src="/icon/32.png"
          width={32}
        />
        <div>
          <h1 className="font-semibold text-sm leading-tight">chromodey</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Tab shortcuts for Chromium
          </p>
        </div>
      </header>
      <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {COMMANDS.map((command) => (
          <li
            className="flex items-center justify-between gap-4 px-4 py-3"
            key={command.id}
          >
            <div>
              <h2 className="font-medium text-sm">{command.title}</h2>
              <p className="mt-0.5 text-xs text-zinc-500 leading-relaxed dark:text-zinc-400">
                {command.description}
              </p>
            </div>
            <KeyCaps command={command} />
          </li>
        ))}
      </ul>
      <footer className="border-zinc-200 border-t px-4 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <p className="font-medium text-zinc-400 uppercase tracking-wide dark:text-zinc-500">
          Read-only
        </p>
        <ul className="mt-1.5 list-disc space-y-1 pl-4">
          <li>Ignored while typing in text fields.</li>
          <li>
            Don&apos;t fire on chrome:// pages, the new tab page, or the Web
            Store.
          </li>
        </ul>
      </footer>
    </main>
  );
}

export default App;
