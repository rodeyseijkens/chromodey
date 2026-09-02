import { browser } from "wxt/browser";
import { defineBackground } from "wxt/utils/define-background";

import type { CommandMessage } from "../lib/commands";
import { COMMAND_MESSAGES, isCommandMessage } from "../lib/commands";
import type { TriggerTab } from "../lib/tab-actions";
import { duplicateActiveTab, popOutActiveTab } from "../lib/tab-actions";

type TabAction = (tab: TriggerTab) => Promise<void>;

/** Service-worker handlers, registered by the message type a command sends. */
const TAB_ACTIONS = new Map<CommandMessage, TabAction>([
  [COMMAND_MESSAGES.popOut, popOutActiveTab],
  [COMMAND_MESSAGES.duplicate, duplicateActiveTab],
]);

export default defineBackground(() => {
  browser.runtime.onMessage.addListener((message: unknown, sender) => {
    if (!isCommandMessage(message)) {
      return;
    }
    const { tab } = sender;
    if (tab === undefined) {
      return;
    }
    const run = TAB_ACTIONS.get(message.type);
    if (run === undefined) {
      return;
    }
    run(tab).catch((error) => {
      console.error("chromodey command failed", error);
    });
  });
});
