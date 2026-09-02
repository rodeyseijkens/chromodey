import { browser } from "wxt/browser";

/**
 * Minimal shape of the tab that triggered a command. The `sender.tab` object
 * from `runtime.onMessage` satisfies it structurally, which keeps these
 * functions decoupled from the full extension tab type.
 */
export type TriggerTab = {
  id?: number;
  windowId?: number;
};

/**
 * Shift+D: duplicate the current tab. Chrome inserts the clone adjacent to the
 * original, so no positioning is needed.
 */
export async function duplicateActiveTab(tab: TriggerTab): Promise<void> {
  if (tab.id === undefined) {
    return;
  }
  await browser.tabs.duplicate(tab.id);
}

/**
 * Shift+W: move the current tab into its own window.
 *
 * Moving the last tab of a window would normally close that window. To keep
 * it alive, a placeholder new-tab is opened first; the original window then
 * keeps the placeholder once the active tab has been popped out.
 */
export async function popOutActiveTab(tab: TriggerTab): Promise<void> {
  if (tab.id === undefined || tab.windowId === undefined) {
    return;
  }
  const windowTabs = await browser.tabs.query({ windowId: tab.windowId });
  if (windowTabs.length > 1) {
    await browser.windows.create({ tabId: tab.id });
    return;
  }
  await browser.tabs.create({ windowId: tab.windowId });
  await browser.windows.create({ tabId: tab.id });
}
