import { notion } from "./client";

export async function readPage(pageId: string): Promise<any[]> {
  const response = await notion.blocks.children.list({
    block_id: pageId,
  });

  return response.results;
}