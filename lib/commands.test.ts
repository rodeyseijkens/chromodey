import { describe, expect, it } from "vitest";

import type { KeyEventLike } from "./commands";
import {
  COMMAND_MESSAGES,
  COMMANDS,
  comboKeys,
  findCommand,
  formatCombo,
  isCommandMessage,
  matchesCombo,
} from "./commands";

const [popOutCommand, duplicateCommand] = COMMANDS;

function shiftKeyEvent(overrides: Partial<KeyEventLike> = {}): KeyEventLike {
  return {
    altKey: false,
    code: "KeyW",
    ctrlKey: false,
    metaKey: false,
    repeat: false,
    shiftKey: true,
    ...overrides,
  };
}

describe("command registry", () => {
  it("defines exactly the two confirmed shortcuts", () => {
    expect(COMMANDS.map((command) => command.id)).toEqual([
      "pop-out",
      "duplicate",
    ]);
  });

  it("gives every command a unique message type", () => {
    const messages = COMMANDS.map((command) => command.message);
    expect(new Set(messages).size).toBe(messages.length);
  });
});

describe("key matching", () => {
  it("matches Shift+W to the pop-out command", () => {
    expect(findCommand(shiftKeyEvent())).toBe(popOutCommand);
  });

  it("matches Shift+D to the duplicate command", () => {
    expect(findCommand(shiftKeyEvent({ code: "KeyD" }))).toBe(duplicateCommand);
  });

  it("does not match a bare W", () => {
    expect(findCommand(shiftKeyEvent({ shiftKey: false }))).toBeUndefined();
  });

  it("does not match when Ctrl, Alt, or Meta is also held", () => {
    expect(findCommand(shiftKeyEvent({ ctrlKey: true }))).toBeUndefined();
    expect(findCommand(shiftKeyEvent({ altKey: true }))).toBeUndefined();
    expect(findCommand(shiftKeyEvent({ metaKey: true }))).toBeUndefined();
  });

  it("does not match a held (auto-repeating) key", () => {
    expect(findCommand(shiftKeyEvent({ repeat: true }))).toBeUndefined();
  });

  it("does not match an unregistered key", () => {
    expect(findCommand(shiftKeyEvent({ code: "KeyA" }))).toBeUndefined();
  });

  it("matches a combo directly only with exactly its modifiers", () => {
    const { combo } = popOutCommand;
    expect(matchesCombo(shiftKeyEvent(), combo)).toBe(true);
    expect(matchesCombo(shiftKeyEvent({ ctrlKey: true }), combo)).toBe(false);
  });
});

describe("combo labels", () => {
  it("renders Shift+W key chips and label", () => {
    const { combo } = popOutCommand;
    expect(comboKeys(combo)).toEqual(["Shift", "W"]);
    expect(formatCombo(combo)).toBe("Shift+W");
  });
});

describe("message payload guard", () => {
  it("accepts every registry message type", () => {
    for (const message of Object.values(COMMAND_MESSAGES)) {
      expect(isCommandMessage({ type: message })).toBe(true);
    }
  });

  it("rejects unknown, missing, or malformed payloads", () => {
    expect(isCommandMessage({ type: "chromodey:unknown" })).toBe(false);
    expect(isCommandMessage({})).toBe(false);
    expect(isCommandMessage(null)).toBe(false);
    expect(isCommandMessage("chromodey:pop-out")).toBe(false);
    expect(isCommandMessage([])).toBe(false);
  });
});
