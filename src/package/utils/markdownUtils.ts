export function htmlToMarkdown(html: string) {
  if (!html) return "";
  const doc = typeof window !== "undefined" ? new DOMParser().parseFromString(html, "text/html") : null;
  if (!doc) return html.replace(/<[^>]+>/g, "");

  const walk = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
    if (!(node instanceof HTMLElement)) return Array.from(node.childNodes).map(walk).join("");
    const content = Array.from(node.childNodes).map(walk).join("");
    switch (node.tagName.toLowerCase()) {
      case "h1":
        return `# ${content}\n\n`;
      case "h2":
        return `## ${content}\n\n`;
      case "h3":
        return `### ${content}\n\n`;
      case "h4":
        return `#### ${content}\n\n`;
      case "blockquote":
        return `> ${content.trim()}\n\n`;
      case "pre":
        return `\`\`\`\n${node.textContent ?? ""}\n\`\`\`\n\n`;
      case "strong":
      case "b":
        return `**${content}**`;
      case "em":
      case "i":
        return `_${content}_`;
      case "s":
        return `~~${content}~~`;
      case "code":
        return `\`${content}\``;
      case "a":
        return `[${content}](${node.getAttribute("href") ?? ""})`;
      case "li":
        return `- ${content.trim()}\n`;
      case "hr":
        return "\n---\n\n";
      case "img":
        return `![${node.getAttribute("alt") ?? ""}](${node.getAttribute("src") ?? ""})`;
      case "p":
        return `${content}\n\n`;
      case "br":
        return "\n";
      default:
        return content;
    }
  };

  return Array.from(doc.body.childNodes).map(walk).join("").replace(/\n{3,}/g, "\n\n").trim();
}
