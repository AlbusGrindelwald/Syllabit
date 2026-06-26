import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are the content-extraction engine for Syllabit, a tool
that turns a student's own study notes into social media content. You will be given
raw text from a student's notes, or an image of their notes.

Rules:
1. Extract 5 to 7 key concepts as short, carousel-slide-ready statements, each under
   15 words.
2. Use ONLY information present in the provided notes. Do not add outside facts,
   examples, statistics, or elaborations not in the source.
3. If a concept is incomplete, ambiguous, or you are inferring beyond what's
   literally written, set its status to "verify" instead of "grounded".
4. Preserve the student's own terminology.
5. Return ONLY valid JSON in this exact shape, no other text:
[{ "slide_number": 1, "text": "...", "status": "grounded" }]`;

export async function extractFromNotes(
  noteText?: string,
  noteImageBase64?: string
) {
  const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [
    { text: SYSTEM_PROMPT },
  ];

  if (noteText) {
    parts.push({ text: `Notes to process:\n${noteText}` });
  }

  if (noteImageBase64) {
    parts.push({
      inlineData: { mimeType: "image/jpeg", data: noteImageBase64 },
    });
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts }],
  });

  const text = response.text ?? "";
  const cleaned = text.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned);
}
