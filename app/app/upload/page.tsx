"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { SAMPLE_NOTE } from "@/lib/sampleNote";
import { setSessionNote } from "@/lib/storage";

export default function UploadPage() {
  const router = useRouter();
  const [noteText, setNoteText] = useState("");
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function loadSampleNote() {
    setNoteText(SAMPLE_NOTE);
    setFileName(null);
    setImageBase64(null);
  }

  function handleFileChange(file: File) {
    setFileName(file.name);

    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        const b64 = result.split(",")[1];
        setImageBase64(b64);
        setNoteText("");
      };
      reader.readAsDataURL(file);
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        setNoteText((e.target?.result as string) ?? "");
        setImageBase64(null);
      };
      reader.readAsText(file);
    }
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileChange(file);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleExtract() {
    if (!noteText && !imageBase64) return;
    setLoading(true);

    if (noteText) {
      setSessionNote(noteText);
      sessionStorage.removeItem("syllabit_session_image");
    }

    if (imageBase64) {
      sessionStorage.setItem("syllabit_session_image", imageBase64);
      sessionStorage.removeItem("syllabit_session_note");
    }

    router.push("/app/extract");
  }

  const hasContent = noteText.trim().length > 0 || !!imageBase64;

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link href="/app/dashboard" className="text-sm text-ink/50 hover:text-ink transition-colors mb-4 inline-flex items-center gap-1">
            ← Dashboard
          </Link>
          <h1 className="font-cabinet font-bold text-3xl text-ink mt-2 mb-1">
            Upload your notes
          </h1>
          <p className="text-ink/60">Drop an image, paste text, or try the sample note.</p>
        </div>

        {/* Drag & Drop Zone */}
        <div
          onDrop={onDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onClick={() => fileRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all mb-4 ${
            dragging
              ? "border-coral bg-coral/5 scale-[1.01]"
              : "border-gray-200 bg-white hover:border-gray-300 hover:bg-paper"
          }`}
          role="button"
          tabIndex={0}
          aria-label="Upload notes — click or drag and drop"
          onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/*,.txt,.pdf"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
          />

          {fileName ? (
            <div className="flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-sage/20 flex items-center justify-center text-2xl">
                {imageBase64 ? "🖼️" : "📄"}
              </div>
              <p className="font-medium text-ink">{fileName}</p>
              <p className="text-xs text-ink/50">Click to replace</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-paper border border-gray-200 flex items-center justify-center text-3xl">
                ⬆️
              </div>
              <div>
                <p className="font-cabinet font-semibold text-ink mb-1">Drop your notes here</p>
                <p className="text-sm text-ink/50">Supports JPG, PNG, WEBP, TXT</p>
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-ink/40 font-mono">OR</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Text paste area */}
        <div className="mb-4">
          <label htmlFor="note-paste" className="block text-sm font-medium text-ink mb-2">
            Paste your notes as text
          </label>
          <textarea
            id="note-paste"
            value={noteText}
            onChange={(e) => {
              setNoteText(e.target.value);
              setImageBase64(null);
              setFileName(null);
            }}
            rows={8}
            placeholder="Paste your study notes here..."
            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink/30 font-mono resize-none focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent transition-shadow"
          />
        </div>

        {/* Sample note button */}
        <button
          onClick={loadSampleNote}
          className="w-full border border-dashed border-highlighter bg-highlighter/10 text-ink font-medium text-sm py-3 rounded-xl hover:bg-highlighter/20 transition-colors mb-6 focus:outline-none focus:ring-2 focus:ring-highlighter focus:ring-offset-2"
        >
          ✦ Try a sample note (Database Normalization)
        </button>

        {/* Extract button */}
        <button
          onClick={handleExtract}
          disabled={!hasContent || loading}
          className="w-full bg-coral text-white font-bold text-base py-4 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 shadow-lg shadow-coral/20"
        >
          {loading ? "Processing…" : "Extract key concepts →"}
        </button>
      </main>
    </div>
  );
}
