export function extractText(blocks: any[]): string {
  return blocks
    .map((block) => {
      if (block.type === "paragraph") {
        return block.paragraph.rich_text
          .map((t: any) => t.plain_text)
          .join("");
      }
      return "";
    })
    .join("\n");
}