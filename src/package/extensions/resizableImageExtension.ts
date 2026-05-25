import Image from "@tiptap/extension-image";

export const ResizableImageExtension = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: null,
        parseHTML: (element) => element.getAttribute("width"),
        renderHTML: (attributes) => (attributes.width ? { width: attributes.width } : {})
      },
      align: {
        default: "center",
        parseHTML: (element) => element.getAttribute("data-align") ?? "center",
        renderHTML: (attributes) => ({ "data-align": attributes.align })
      },
      caption: {
        default: null,
        parseHTML: (element) => element.getAttribute("data-caption"),
        renderHTML: (attributes) => (attributes.caption ? { "data-caption": attributes.caption } : {})
      },
      rounded: {
        default: false,
        parseHTML: (element) => element.getAttribute("data-rounded") === "true",
        renderHTML: (attributes) => (attributes.rounded ? { "data-rounded": "true" } : {})
      }
    };
  }
});
