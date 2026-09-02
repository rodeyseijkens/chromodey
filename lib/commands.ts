/**
 * Command registry: the single source of truth for chromodey's shortcuts.
 *
 * Every shortcut is one entry here. Wiring a new shortcut means adding one
 * registry entry, one handler in the service worker keyed by `message`, and one
 * line in the popup. The registry itself is pure so it can be unit-tested.
 */

export const COMMAND_MESSAGES = {
  duplicate: "chromodey:duplicate-tab",
  popOut: "chromodey:pop-out",
} as const;

export type CommandMessage =
  (typeof COMMAND_MESSAGES)[keyof typeof COMMAND_MESSAGES];

export type CommandMessagePayload = {
  type: CommandMessage;
};

export type KeyCombo = {
  /** `KeyboardEvent.code` of the trigger key, e.g. "KeyW". */
  code: string;
  /** Whether Shift must be held (exactly). */
  shiftKey: boolean;
};

export type CommandDefinition = {
  /** Keys that trigger the command. */
  combo: KeyCombo;
  /** One-line action description shown in the popup. */
  description: string;
  /** Stable identifier, also used as the popup list key. */
  id: string;
  /** When true, the shortcut is ignored while focus is in an editable field. */
  ignoreEditable: boolean;
  /** Message the content script sends to the service worker. */
  message: CommandMessage;
  /** Human-readable action name shown in the popup. */
  title: string;
};

export const COMMANDS = [
  {
    combo: { code: "KeyW", shiftKey: true },
    description: "Move the current tab into its own window.",
    id: "pop-out",
    ignoreEditable: true,
    message: COMMAND_MESSAGES.popOut,
    title: "Pop out tab",
  },
  {
    combo: { code: "KeyD", shiftKey: true },
    description: "Clone the current tab right next to it.",
    id: "duplicate",
    ignoreEditable: true,
    message: COMMAND_MESSAGES.duplicate,
    title: "Duplicate tab",
  },
] as const satisfies readonly CommandDefinition[];

export type Command = (typeof COMMANDS)[number];

/**
 * Minimal shape of a keydown event that the pure matcher relies on. The real
 * `KeyboardEvent` satisfies it structurally.
 */
export type KeyEventLike = {
  altKey: boolean;
  code: string;
  ctrlKey: boolean;
  metaKey: boolean;
  repeat: boolean;
  shiftKey: boolean;
};

export function matchesCombo(event: KeyEventLike, combo: KeyCombo): boolean {
  return (
    !event.repeat &&
    event.code === combo.code &&
    event.shiftKey === combo.shiftKey &&
    !event.ctrlKey &&
    !event.altKey &&
    !event.metaKey
  );
}

export function findCommand(event: KeyEventLike): Command | undefined {
  return COMMANDS.find((command) => matchesCombo(event, command.combo));
}

const KEY_CODE_PREFIX = "Key";

function keyLabel(code: string): string {
  return code.startsWith(KEY_CODE_PREFIX)
    ? code.slice(KEY_CODE_PREFIX.length)
    : code;
}

/** Human-readable key chips for a combo, e.g. ["Shift", "W"]. */
export function comboKeys(combo: KeyCombo): string[] {
  const keys = [keyLabel(combo.code)];
  if (combo.shiftKey) {
    keys.unshift("Shift");
  }
  return keys;
}

/** Human-readable combo label, e.g. "Shift+W". */
export function formatCombo(combo: KeyCombo): string {
  return comboKeys(combo).join("+");
}

const COMMAND_MESSAGE_TYPES = new Set<string>(Object.values(COMMAND_MESSAGES));

/** Type guard for messages arriving from content scripts over `runtime.onMessage`. */
export function isCommandMessage(
  value: unknown,
): value is CommandMessagePayload {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const type: unknown = Reflect.get(value, "type");
  return typeof type === "string" && COMMAND_MESSAGE_TYPES.has(type);
}
