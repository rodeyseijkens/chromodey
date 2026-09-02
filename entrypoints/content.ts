import { browser } from "wxt/browser";
import { defineContentScript } from "wxt/utils/define-content-script";

import { findCommand } from "../lib/commands";
import { isEditableTarget } from "../lib/editable";

export default defineContentScript({
  main() {
    window.addEventListener(
      "keydown",
      (event) => {
        const command = findCommand(event);
        if (command === undefined) {
          return;
        }
        if (
          command.ignoreEditable &&
          isEditableTarget(document.activeElement)
        ) {
          return;
        }
        if (!event.isTrusted) {
          return;
        }
        event.preventDefault();
        void browser.runtime.sendMessage({ type: command.message });
      },
      true,
    );
  },
  matches: ["<all_urls>"],
});
