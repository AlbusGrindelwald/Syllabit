"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { Post } from "@/lib/types";

export default function ExportPage() {
  const [post, setPost] = useState<Post | null>(null);
  const [copied, setCopied] = useState(false);
  const [scheduled, setScheduled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("syllabit_current_post");
      if (raw) setPost(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  async function copyCaption() {
    if (!post) return;
    const text = `${post.caption}\n\n${post.hashtags.join(" ")}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadSlide(slide: { slide_number: number; text: string; status: string }) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 1080;
    canvas.height = 1080;

    // Background
    ctx.fillStyle = slide.slide_number === 1 ? "#FFD93D" : "#FFFFFF";
    ctx.fillRect(0, 0, 1080, 1080);

    // Slide number
    ctx.fillStyle = "rgba(26,31,54,0.3)";
    ctx.font = "bold 36px monospace";
    ctx.fillText(`0${slide.slide_number}`, 80, 100);

    // Main text
    ctx.fillStyle = "#1A1F36";
    ctx.font = "bold 64px Inter, sans-serif";
    const words = slide.text.split(" ");
    let line = "";
    let y = 480;
    for (const word of words) {
      const test = line + word + " ";
      if (ctx.measureText(test).width > 920 && line) {
        ctx.fillText(line.trim(), 80, y);
        y += 80;
        line = word + " ";
      } else {
        line = test;
      }
    }
    ctx.fillText(line.trim(), 80, y);

    // Verify badge
    if (slide.status === "verify") {
      ctx.fillStyle = "#FF5C4D";
      ctx.font = "bold 28px monospace";
      ctx.fillText("⚠ Verify this", 80, y + 80);
    }

    // Branding
    ctx.fillStyle = "rgba(26,31,54,0.25)";
    ctx.font = "24px monospace";
    ctx.fillText("syllabit", 80, 1020);

    const link = document.createElement("a");
    link.download = `slide-${slide.slide_number}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function handleSchedule() {
    setScheduled(true);
    setTimeout(() => setScheduled(false), 3000);
  }

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />
      <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link href="/app/editor" className="text-sm text-ink/50 hover:text-ink transition-colors mb-4 inline-flex items-center gap-1">
            ← Back to editor
          </Link>
          <h1 className="font-cabinet font-bold text-3xl text-ink mt-2 mb-1">
            Export your content
          </h1>
          <p className="text-ink/60">Download, copy, or mock-schedule to Instagram.</p>
        </div>

        {!post ? (
          <div className="text-center py-20 text-ink/40">
            <p>No content found. <Link href="/app/upload" className="text-coral underline">Start over</Link></p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Copy caption */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-cabinet font-semibold text-ink mb-3">Caption + hashtags</h2>
              <div className="bg-paper rounded-xl p-4 mb-4 font-mono text-sm text-ink/70 whitespace-pre-wrap">
                {post.caption}
                {"\n\n"}
                {post.hashtags.join(" ")}
              </div>
              <button
                onClick={copyCaption}
                className={`w-full font-semibold py-3 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  copied
                    ? "bg-sage text-white focus:ring-sage"
                    : "bg-ink text-white hover:bg-ink/80 focus:ring-ink"
                }`}
              >
                {copied ? "✓ Copied to clipboard!" : "Copy caption + hashtags"}
              </button>
            </div>

            {/* Download slides */}
            {post.format === "carousel" && post.slides.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="font-cabinet font-semibold text-ink mb-1">Download slides as images</h2>
                <p className="text-xs text-ink/50 mb-4">1080×1080px PNG — ready to upload to Instagram</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {post.slides.map((slide) => (
                    <button
                      key={slide.slide_number}
                      onClick={() => downloadSlide(slide)}
                      className="group border border-gray-200 rounded-xl p-3 hover:border-coral/40 hover:bg-coral/5 transition-all text-left focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
                    >
                      <div className={`rounded-lg h-16 flex items-center justify-center mb-2 ${slide.slide_number === 1 ? "bg-highlighter/30" : "bg-paper"}`}>
                        <span className="font-mono text-xs text-ink/40">
                          {String(slide.slide_number).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="text-[11px] text-ink/60 line-clamp-2 leading-tight mb-1">{slide.text}</p>
                      <p className="text-[10px] text-coral font-mono group-hover:underline">↓ Download PNG</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Mock schedule */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-cabinet font-semibold text-ink mb-1">Schedule to Instagram</h2>
              <p className="text-xs text-ink/50 mb-4">Connect your account to schedule posts directly (Pro feature — mocked)</p>
              <button
                onClick={handleSchedule}
                className={`w-full font-semibold py-3 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  scheduled
                    ? "bg-sage text-white focus:ring-sage"
                    : "border-2 border-dashed border-gray-200 text-ink/60 hover:border-sage/60 hover:text-ink focus:ring-sage"
                }`}
              >
                {scheduled ? "✓ Scheduled for tomorrow 9:00 AM!" : "📅 Schedule to Instagram"}
              </button>
            </div>

            {/* Start over */}
            <div className="text-center pt-4">
              <Link
                href="/app/upload"
                className="text-sm text-ink/50 hover:text-ink transition-colors"
              >
                ← Convert another set of notes
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
