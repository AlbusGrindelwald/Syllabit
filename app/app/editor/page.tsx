"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { getSessionSlides, getSessionFormat, getSessionNote, getUser, savePost } from "@/lib/storage";
import { Slide, FormatType, Post, BrandKit, DEFAULT_BRAND_KIT } from "@/lib/types";

function generateCaption(slides: Slide[], topic?: string): string {
  const mainPoints = slides
    .filter((s) => s.status === "grounded")
    .slice(0, 3)
    .map((s) => s.text)
    .join(" → ");
  return `${mainPoints}\n\nSave this for revision! 🧠✨\n\n#studygram #${(topic || "notes").toLowerCase().replace(/\s+/g, "")} #learnwithme #notes #education`;
}

function generateReelScript(slides: Slide[]): { hook: string; body: string[]; cta: string } {
  const grounded = slides.filter((s) => s.status === "grounded");
  const topicLabel = grounded[0]?.text?.split(":")[0] || "this topic";
  return {
    hook: `POV: You finally understand ${topicLabel} 🤯`,
    body: grounded.slice(1).map((s) => `✦ ${s.text}`),
    cta: "Save this & share with your study group! Drop your questions below 👇",
  };
}

export default function EditorPage() {
  const router = useRouter();
  const [slides, setSlides] = useState<Slide[]>([]);
  const [format, setFormat] = useState<FormatType>("carousel");
  const [noteExcerpt, setNoteExcerpt] = useState("");
  const [caption, setCaption] = useState("");
  const [reelScript, setReelScript] = useState<{ hook: string; body: string[]; cta: string } | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [brandKit, setBrandKit] = useState<BrandKit>(DEFAULT_BRAND_KIT);
  const [topic, setTopic] = useState("");
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const user = getUser();
    setBrandKit(user.brandKit);
    setTopic(user.topic);

    const storedSlides = getSessionSlides();
    const storedFormat = (getSessionFormat() as FormatType) || "carousel";
    const storedNote = getSessionNote() || "";

    if (!storedSlides) {
      router.push("/app/upload");
      return;
    }

    setSlides(storedSlides);
    setFormat(storedFormat);
    setNoteExcerpt(storedNote.slice(0, 300) + (storedNote.length > 300 ? "…" : ""));
    setCaption(generateCaption(storedSlides, user.topic));

    if (storedFormat === "reel") {
      setReelScript(generateReelScript(storedSlides));
    }
  }, [router]);

  function updateSlideText(index: number, text: string) {
    setSlides((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], text };
      return updated;
    });
  }

  function handleSave() {
    const post: Post = {
      id: `post_${Date.now()}`,
      title: slides[0]?.text || "Untitled",
      format,
      slides,
      caption,
      hashtags: ["#studygram", "#notes", "#learnwithme"],
      createdAt: new Date().toISOString(),
    };
    savePost(post);
    sessionStorage.setItem("syllabit_current_post", JSON.stringify(post));
    router.push("/app/export");
  }

  const accentColor = brandKit.primaryColor;

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link href="/app/format" className="text-sm text-ink/50 hover:text-ink transition-colors inline-flex items-center gap-1 mb-1">
              ← Format
            </Link>
            <h1 className="font-cabinet font-bold text-2xl text-ink">Editor</h1>
          </div>
          <button
            onClick={handleSave}
            className="bg-coral text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 shadow-md shadow-coral/20"
          >
            Save & Export →
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left — Original note */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-xs text-ink/40 uppercase tracking-wider">Original notes</span>
            </div>
            <div className="bg-paper rounded-xl p-4 font-mono text-sm text-ink/70 leading-relaxed whitespace-pre-wrap min-h-32">
              {noteExcerpt || "Your note excerpt will appear here."}
            </div>

            {/* Caption editor */}
            <div className="mt-4">
              <label className="font-mono text-xs text-ink/40 uppercase tracking-wider block mb-2">
                Caption + hashtags
              </label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                rows={4}
                className="w-full bg-paper border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink resize-none focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent"
              />
            </div>
          </div>

          {/* Right — Generated content */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink/40 uppercase tracking-wider capitalize">{format} preview</span>
              <span className="text-xs font-mono text-ink/30">{slides.length} slides</span>
            </div>

            {/* Carousel format */}
            {format === "carousel" && (
              <>
                <div
                  ref={stripRef}
                  className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-hide mb-3"
                >
                  {slides.map((slide, i) => (
                    <div
                      key={slide.slide_number}
                      onClick={() => setActiveSlide(i)}
                      className={`snap-start flex-none w-44 rounded-2xl p-4 cursor-pointer transition-all shadow-sm ${
                        activeSlide === i ? "ring-2 ring-coral ring-offset-2" : "hover:shadow-md"
                      }`}
                      style={{ backgroundColor: i === 0 ? accentColor : i % 2 === 0 ? "#F5F6FA" : "#FFFFFF" }}
                    >
                      <p className="font-mono text-[10px] text-ink/40 mb-2">
                        {String(slide.slide_number).padStart(2, "0")}
                      </p>
                      <p className="font-cabinet font-semibold text-ink text-sm leading-tight">
                        {slide.text}
                      </p>
                      {slide.status === "verify" && (
                        <span className="mt-2 inline-block text-[9px] bg-coral text-white px-1.5 py-0.5 rounded font-mono">
                          verify
                        </span>
                      )}
                      <div className="mt-3 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-ink/20" />
                        <span className="text-[8px] font-mono text-ink/30">syllabit</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Active slide editor */}
                {slides[activeSlide] && (
                  <div className="bg-paper rounded-xl p-4">
                    <label className="font-mono text-xs text-ink/40 block mb-2">
                      Editing slide {activeSlide + 1}
                    </label>
                    <textarea
                      value={slides[activeSlide].text}
                      onChange={(e) => updateSlideText(activeSlide, e.target.value)}
                      rows={3}
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm text-ink resize-none focus:outline-none focus:ring-2 focus:ring-coral"
                    />
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${slides[activeSlide].status === "grounded" ? "bg-highlighter text-ink" : "bg-coral text-white"}`}>
                        {slides[activeSlide].status === "grounded" ? "✓ From your notes" : "⚠ Verify this"}
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Reel script format */}
            {format === "reel" && reelScript && (
              <div className="space-y-3">
                {[
                  { label: "HOOK", content: reelScript.hook, color: "bg-coral/10 border-coral/20" },
                  { label: "BODY", content: reelScript.body.join("\n"), color: "bg-highlighter/20 border-highlighter/30" },
                  { label: "CTA", content: reelScript.cta, color: "bg-sage/20 border-sage/30" },
                ].map((block) => (
                  <div key={block.label} className={`border rounded-xl p-4 ${block.color}`}>
                    <p className="font-mono text-xs text-ink/40 mb-2">{block.label}</p>
                    <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap">{block.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Caption only format */}
            {format === "caption" && (
              <div className="bg-paper rounded-xl p-4">
                <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap">{caption}</p>
              </div>
            )}
          </div>
        </div>

        {/* Brand kit preview */}
        <div className="mt-4 flex items-center gap-3">
          <span className="font-mono text-xs text-ink/40">Brand kit:</span>
          <div className="w-5 h-5 rounded-full border border-white shadow-sm" style={{ backgroundColor: brandKit.primaryColor }} title="Primary" />
          <div className="w-5 h-5 rounded-full border border-white shadow-sm" style={{ backgroundColor: brandKit.accentColor }} title="Accent" />
          <span className="text-xs text-ink/40">{brandKit.aesthetic}</span>
          <Link href="/app/settings" className="text-xs text-coral hover:underline ml-auto">Edit brand kit →</Link>
        </div>
      </main>
    </div>
  );
}
