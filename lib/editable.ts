const EDITABLE_TAG_NAMES = new Set(["INPUT", "TEXTAREA"]);
const EDITABLE_CONTENT_ATTRIBUTES = new Set(["true", "plaintext-only"]);

function isEditableElement(element: Element): boolean {
  if (EDITABLE_TAG_NAMES.has(element.tagName)) {
    return true;
  }
  if (element instanceof HTMLElement && element.isContentEditable) {
    return true;
  }
  const contentEditable = element.getAttribute("contenteditable");
  return (
    contentEditable !== null && EDITABLE_CONTENT_ATTRIBUTES.has(contentEditable)
  );
}

/**
 * Whether `target` is, or sits inside, an editable field (input, textarea, or
 * contenteditable region). Shortcuts must not fire while the user is typing,
 * so this walks up the ancestor chain from the focused element.
 */
export function isEditableTarget(target: Element | null): boolean {
  let current = target;
  while (current !== null) {
    if (isEditableElement(current)) {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}
