import { describe, expect, it } from "vitest";

import { isEditableTarget } from "./editable";

function childElement(html: string): Element {
  const template = document.createElement("template");
  template.innerHTML = html;
  const element = template.content.firstElementChild;
  if (element === null) {
    throw new Error("Expected markup to contain an element");
  }
  return element;
}

function descendantElement(html: string): Element {
  const parent = childElement(html);
  const element = parent.firstElementChild;
  if (element === null) {
    throw new Error("Expected markup to contain a descendant");
  }
  return element;
}

describe("editable target detection", () => {
  it("treats an input as editable", () => {
    expect(isEditableTarget(childElement("<input />"))).toBe(true);
  });

  it("treats a textarea as editable", () => {
    expect(isEditableTarget(childElement("<textarea />"))).toBe(true);
  });

  it("treats a contenteditable region as editable", () => {
    expect(
      isEditableTarget(childElement('<div contenteditable="true">text</div>')),
    ).toBe(true);
  });

  it("treats a plaintext-only region as editable", () => {
    expect(
      isEditableTarget(
        childElement('<div contenteditable="plaintext-only">text</div>'),
      ),
    ).toBe(true);
  });

  it("treats descendants of a contenteditable region as editable", () => {
    const span = descendantElement(
      '<div contenteditable="true"><span></span></div>',
    );
    expect(isEditableTarget(span)).toBe(true);
  });

  it("treats regular elements as non-editable", () => {
    expect(isEditableTarget(childElement("<button>Click</button>"))).toBe(
      false,
    );
    expect(isEditableTarget(childElement("<div>text</div>"))).toBe(false);
  });

  it("treats a select as non-editable per the confirmed spec", () => {
    expect(
      isEditableTarget(childElement("<select><option>a</option></select>")),
    ).toBe(false);
  });

  it("handles null", () => {
    expect(isEditableTarget(null)).toBe(false);
  });
});
