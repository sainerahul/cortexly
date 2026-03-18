import "dotenv/config";

import { readPage } from "./notion/readPage";
import { extractText } from "./utils/extractText";
import { improveNotes } from "./openai/client";
import { updatePage } from "./notion/updatePage";

const PAGE_ID = process.env.NOTION_PAGE_ID!;

function parseMetadata(text: string) {
  const subject = text.match(/Subject:\s*(.*)/i)?.[1]?.trim() || "Unknown";
  const chapter = text.match(/Chapter:\s*(.*)/i)?.[1]?.trim() || "General";
  const exam = text.match(/Exam:\s*(.*)/i)?.[1]?.trim() || "General";

  const notes = text.split("---")[1]?.trim() || text;

  return { subject, chapter, exam, notes };
}

async function main() {
  console.log("📖 Reading Notion page...");
  const blocks = await readPage(PAGE_ID);

  const fullText = extractText(blocks);
  console.log("\n📝 Raw Content:\n", fullText);

  const { subject, chapter, exam, notes } = parseMetadata(fullText);

  console.log("\n📊 Parsed Metadata:");
  console.log({ subject, chapter, exam });

  console.log("\n🤖 Generating revision notes...");
  const improved = await improveNotes({
    subject,
    chapter,
    exam,
    notes,
  });

  console.log("\n✨ Final Output:\n", improved);

  console.log("\n📤 Updating Notion...");
  await updatePage(PAGE_ID, improved);

  console.log("✅ Done!");
}

main().catch(console.error);