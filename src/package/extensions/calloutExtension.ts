import { mergeAttributes, Node } from "@tiptap/core";

export type CalloutKind = "info" | "warning" | "success" | "error";

export const CalloutExtension = Node.create({
  name: "callout",
  group: "block",
  content: "block+",
  defining: true,
  addAttributes() {
    return {
      kind: {
        default: "info",
        parseHTML: (element) => element.getAttribute("data-kind") ?? "info",
        renderHTML: (attributes) => ({ "data-kind": attributes.kind })
      }
    };
  },
  parseHTML() {
    return [{ tag: "aside[data-type='callout']" }];
  },
  renderHTML({ HTMLAttributes }) {
    return ["aside", mergeAttributes(HTMLAttributes, { "data-type": "callout", class: "nt-callout" }), 0];
  },
  addCommands() {
    return {
      setCallout:
        (kind: CalloutKind = "info") =>
        ({ commands }) =>
          commands.wrapIn(this.name, { kind })
    };
  }
});

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      setCallout: (kind?: CalloutKind) => ReturnType;
    };
  }
}
