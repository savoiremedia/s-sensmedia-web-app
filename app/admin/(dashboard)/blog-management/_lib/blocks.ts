import type { PartialBlock } from "@blocknote/core";

/**
 * Normalises stored post bodies into blocks BlockNote 0.57 can load.
 *
 * BlockNote 0.5x changed its list model: a list is now a *flat run of
 * `bulletListItem` / `numberedListItem` / `checkListItem` blocks*, not a
 * `bulletList` node wrapping `listItem` children. Bodies written with the old
 * shape (or with our old `{ type: "list", items: [...] }` constant shape)
 * make the editor throw "Error creating document from blocks passed as
 * `initialContent`", so every body is translated here before it is loaded or
 * stored.
 */

type Inline = { type: "text"; text: string; styles: Record<string, never> };

const LIST_ITEM_TYPES = {
  bulletList: "bulletListItem",
  bulletListItem: "bulletListItem",
  orderedList: "numberedListItem",
  numberedList: "numberedListItem",
  numberedListItem: "numberedListItem",
  checkList: "checkListItem",
  checkListItem: "checkListItem",
  toggleList: "toggleListItem",
  toggleListItem: "toggleListItem",
  listItem: "bulletListItem",
} as const;

const GROUPED_LIST_TYPES = new Set([
  "bulletList",
  "orderedList",
  "numberedList",
  "checkList",
  "toggleList",
]);

const SIMPLE_TYPES = new Set([
  "paragraph",
  "heading",
  "quote",
  "codeBlock",
  "divider",
  "image",
  "video",
  "audio",
  "file",
]);

function toInline(content: unknown): Inline[] {
  if (typeof content === "string") {
    return content ? [{ type: "text", text: content, styles: {} }] : [];
  }
  if (!Array.isArray(content)) return [];

  const out: Inline[] = [];
  for (const node of content) {
    if (typeof node === "string") {
      if (node) out.push({ type: "text", text: node, styles: {} });
      continue;
    }
    if (!node || typeof node !== "object") continue;

    const item = node as { type?: string; text?: string; content?: unknown };
    if (item.type === "text" && typeof item.text === "string") {
      out.push({ type: "text", text: item.text, styles: {} });
      continue;
    }
    // Nested blocks (e.g. a list item holding a paragraph) → keep the text.
    const nested = toInline(item.content);
    if (nested.length > 0) out.push(...nested);
  }
  return out;
}

function headingLevel(value: unknown): 1 | 2 | 3 {
  const level = typeof value === "number" ? value : Number(value);
  if (level === 1 || level === 2 || level === 3) return level;
  return 2;
}

/** Convert any stored body shape into blocks BlockNote can open. */
export function toBlockNoteBlocks(raw: unknown): PartialBlock[] {
  if (!Array.isArray(raw)) return [];

  const blocks: PartialBlock[] = [];

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;

    const block = entry as {
      type?: string;
      text?: string;
      items?: unknown;
      level?: unknown;
      language?: unknown;
      url?: unknown;
      content?: unknown;
    };
    const type = block.type ?? "";

    // Legacy constant shape: { type: "list", items: ["…", "…"] }
    if (type === "list" && Array.isArray(block.items)) {
      for (const item of block.items) {
        const inline = toInline(item);
        if (inline.length > 0) {
          blocks.push({
            type: "bulletListItem",
            content: inline,
          } as PartialBlock);
        }
      }
      continue;
    }

    // Legacy grouped list: { type: "bulletList", content: [{ type: "listItem", … }] }
    if (GROUPED_LIST_TYPES.has(type)) {
      const itemType = LIST_ITEM_TYPES[type as keyof typeof LIST_ITEM_TYPES];
      const children = Array.isArray(block.content) ? block.content : [];
      for (const child of children) {
        const childBlock = child as {
          type?: string;
          text?: string;
          content?: unknown;
        };
        const inline = toInline(
          childBlock.content ?? (childBlock.text ? [childBlock.text] : []),
        );
        if (inline.length > 0) {
          blocks.push({ type: itemType, content: inline } as PartialBlock);
        }
      }
      continue;
    }

    // List item blocks (new model) — keep them, just clean the inline content.
    if (type in LIST_ITEM_TYPES) {
      const itemType = LIST_ITEM_TYPES[type as keyof typeof LIST_ITEM_TYPES];
      const inline = toInline(
        block.content ?? (block.text ? [block.text] : []),
      );
      blocks.push({ type: itemType, content: inline } as PartialBlock);
      continue;
    }

    if (type === "heading") {
      blocks.push({
        type: "heading",
        level: headingLevel(block.level),
        content: toInline(block.content ?? (block.text ? [block.text] : [])),
      } as PartialBlock);
      continue;
    }

    if (type === "codeBlock") {
      blocks.push({
        type: "codeBlock",
        language:
          typeof block.language === "string" && block.language
            ? block.language
            : "text",
        content: toInline(block.content ?? (block.text ? [block.text] : [])),
      } as PartialBlock);
      continue;
    }

    if (type === "image") {
      const url = typeof block.url === "string" ? block.url : "";
      if (!url) continue;
      blocks.push({
        type: "image",
        props: { url },
      } as unknown as PartialBlock);
      continue;
    }

    if (SIMPLE_TYPES.has(type)) {
      blocks.push({
        type,
        content: toInline(block.content ?? (block.text ? [block.text] : [])),
      } as PartialBlock);
    }
    // Anything else is dropped — an unknown block type would break the editor.
  }

  return blocks;
}
