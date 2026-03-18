import { notion } from "./client";

export async function updatePage(pageId: string, content: string) {
  await notion.blocks.children.append({
    block_id: pageId,
    children: [
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: { content },
            },
          ],
        },
      },
    ],
  });
}