import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

interface ImproveInput {
  subject: string;
  chapter: string;
  exam: string;
  notes: string;
}

export async function improveNotes(input: ImproveInput): Promise<string> {
  const prompt = `
You are an expert tutor helping a student revise for exams.

Context:
- Subject: ${input.subject}
- Chapter: ${input.chapter}
- Exam: ${input.exam}

Task:
Transform the following student notes into highly effective exam revision material.

Instructions:
1. Keep it concise and optimized for quick revision
2. Do NOT add unnecessary explanations
3. Preserve original meaning but improve clarity
4. Focus on what is important for exams

Output format:

## Quick Summary
- 3-5 bullet points summarizing the topic

## Key Concepts
- Important ideas explained briefly

## Important Points
- Critical facts, formulas, or rules

## Likely Exam Questions
- 3-5 questions (short answer or conceptual)

## Flashcards
- Q: ...
  A: ...

Student Notes:
${input.notes}
`;

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
    max_output_tokens: 500,
    temperature: 0.5,
  });

  return response.output_text;
}