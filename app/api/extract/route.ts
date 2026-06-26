import { NextRequest, NextResponse } from "next/server";
import { extractFromNotes } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const { noteText, noteImageBase64 } = await req.json();
    const slides = await extractFromNotes(noteText, noteImageBase64);
    return NextResponse.json({ success: true, slides });
  } catch (err) {
    console.error("[extract route error]", err);
    return NextResponse.json(
      { success: false, error: "extraction_failed" },
      { status: 500 }
    );
  }
}
