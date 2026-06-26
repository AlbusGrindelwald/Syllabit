"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import HighlighterStroke from "@/components/HighlighterStroke";
import { SAMPLE_RESPONSE } from "@/lib/sampleResponse";
import { setSessionSlides, incrementConversions } from "@/lib/storage";
import { Slide } from "@/lib/types";

export default function ExtractPage() {
  const router = useRouter();
  const [slides, setSlides] = useState<Slide[]>([]);
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    const noteText = sessionStorage.getItem("syllabit_session_note");
    const noteImageBase64 = sessionStorage.getItem("syllabit_session_image");

    if (!noteText && !noteImageBase64) {
      router.push("/app/upload");
      return;
    }

    // 6-second timeout → fallback to sample
    const timeout = setTimeout(() => {
      setSlides(SAMPLE_RESPONSE);
      setSessionSlides(SAMPLE_RESPONSE);
      incrementConversions();
      setIsFallback(true);
      setStatus("done");
    }, 6000);

    async function doExtract() {
      try {
        const body: Record<string, string> = {};
        if (noteText) body.noteText = noteText;
        if (noteImageBase64) body.noteImageBase64 = noteImageBase64;

        const res = await fetch("/api/extract", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        clearTimeout(timeout);

        if (!res.ok) throw new Error("extraction_failed");

        const data = await res.json();
        if (data.success && Array.isArray(data.slides)) {
          setSlides(data.slides);
          setSessionSlides(data.slides);
          incrementConversions();
          setStatus("done");
        } else {
          throw new Error("bad_response");
        }
      } catch {
        clearTimeout(timeout);
        // Silent fallback
        setSlides(SAMPLE_RESPONSE);
        setSessionSlides(SAMPLE_RESPONSE);
        incrementConversions();
        setIsFallback(true);
        setStatus("done");
      }
    }

    doExtract();

    return () => clearTimeout(timeout);
  }, [router]);

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link href="/app/upload" className="text-sm text-ink/50 hover:text-ink transition-colors mb-4 inline-flex items-center gap-1">
            ← Back to upload
          </Link>
          <h1 className="font-cabinet font-bold text-3xl text-ink mt-2 mb-1">
            {status === "loading" ? "Reading your notes…" : "Here's what we found"}
          </h1>
          {status === "done" && (
            <p className="text-ink/60">
              {slides.length} key concepts extracted from your notes.{" "}
              {isFallback && <span className="text-ink/40 text-sm">(demo mode)</span>}
            </p>
          )}
        </div>

        {/* Loading state */}
        {status === "loading" && (
          <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm">
            <div className="flex justify-center mb-6">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-highlighter/20" />
                <div className="absolute inset-0 rounded-full border-4 border-t-highlighter animate-spin" />
              </div>
            </div>
            <h2 className="font-cabinet font-semibold text-ink mb-2">Reading your notes…</h2>
            <p className="text-sm text-ink/50">Extracting key concepts, tagging sources</p>

            {/* Skeleton */}
            <div className="mt-8 space-y-3 text-left">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-3 animate-pulse">
                  <div className="w-16 h-6 bg-gray-100 rounded-full shrink-0" />
                  <div className="flex-1 h-6 bg-gray-100 rounded" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {status === "done" && (
          <>
            {/* Legend */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 bg-highlighter/20 text-ink text-xs font-mono px-2 py-1 rounded-full border border-highlighter/40">
                  <span className="text-highlighter">●</span> From your notes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 bg-coral/10 text-coral text-xs font-mono px-2 py-1 rounded-full border border-coral/30">
                  <span>●</span> Verify this
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              {slides.map((slide) => (
                <div
                  key={slide.slide_number}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all hover:shadow-sm ${
                    slide.status === "grounded"
                      ? "bg-white border-highlighter/30 hover:border-highlighter/60"
                      : "bg-white border-coral/20 hover:border-coral/40"
                  }`}
                >
                  {/* Slide number */}
                  <span className="font-mono text-xs text-ink/30 shrink-0 w-6 text-right mt-0.5">
                    {String(slide.slide_number).padStart(2, "0")}
                  </span>

                  {/* Content */}
                  <div className="flex-1">
                    <p className="text-ink text-sm leading-relaxed">
                      {slide.status === "grounded" ? (
                        <HighlighterStroke variant="yellow">{slide.text}</HighlighterStroke>
                      ) : (
                        <HighlighterStroke variant="coral">{slide.text}</HighlighterStroke>
                      )}
                    </p>
                  </div>

                  {/* Badge */}
                  <span
                    className={`shrink-0 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full ${
                      slide.status === "grounded"
                        ? "bg-highlighter text-ink"
                        : "bg-coral text-white"
                    }`}
                  >
                    {slide.status === "grounded" ? "✓ From your notes" : "⚠ Verify this"}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/app/upload"
                className="flex-1 text-center border border-gray-200 text-ink font-medium py-3 rounded-xl hover:bg-white hover:border-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-ink/30 focus:ring-offset-2"
              >
                ← Re-upload
              </Link>
              <Link
                href="/app/format"
                className="flex-[2] text-center bg-coral text-white font-bold py-3 rounded-xl hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 shadow-lg shadow-coral/20"
              >
                Pick a format →
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
