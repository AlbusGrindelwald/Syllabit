"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { setSessionFormat } from "@/lib/storage";
import { FormatType } from "@/lib/types";

const FORMATS: Array<{ type: FormatType; label: string; emoji: string; desc: string; preview: React.ReactNode }> = [
  {
    type: "carousel",
    label: "Carousel",
    emoji: "🎠",
    desc: "5–7 slide Instagram carousel. Each concept gets its own slide.",
    preview: (
      <div className="flex gap-1.5 p-2">
        {["01", "02", "03"].map((n, i) => (
          <div key={n} className={`flex-1 rounded-md p-2 text-center ${i === 0 ? "bg-highlighter" : "bg-gray-100"}`}>
            <p className="text-[8px] font-mono text-ink/40 mb-1">{n}</p>
            <div className="h-0.5 bg-ink/20 rounded mb-0.5" />
            <div className="h-0.5 bg-ink/10 rounded w-3/4 mx-auto" />
          </div>
        ))}
      </div>
    ),
  },
  {
    type: "reel",
    label: "Reel Script",
    emoji: "🎬",
    desc: "Hook → body → CTA. A ready-to-record reel script from your notes.",
    preview: (
      <div className="p-3 space-y-2">
        {[{ label: "HOOK", color: "bg-coral/20" }, { label: "BODY", color: "bg-highlighter/20" }, { label: "CTA", color: "bg-sage/20" }].map((s) => (
          <div key={s.label} className={`${s.color} rounded-md p-1.5`}>
            <p className="text-[8px] font-mono text-ink/40">{s.label}</p>
            <div className="h-0.5 bg-ink/20 rounded mt-1" />
          </div>
        ))}
      </div>
    ),
  },
  {
    type: "caption",
    label: "Caption Only",
    emoji: "✍️",
    desc: "A clean caption + relevant hashtags for any single-image post.",
    preview: (
      <div className="p-3 space-y-2">
        <div className="h-2 bg-ink/10 rounded w-full" />
        <div className="h-2 bg-ink/10 rounded w-5/6" />
        <div className="h-2 bg-ink/10 rounded w-4/5" />
        <div className="mt-2 flex gap-1 flex-wrap">
          {["#notes", "#study"].map((h) => (
            <span key={h} className="text-[9px] bg-highlighter/30 px-1.5 py-0.5 rounded-full font-mono">{h}</span>
          ))}
        </div>
      </div>
    ),
  },
];

export default function FormatPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<FormatType | null>(null);

  function handleProceed() {
    if (!selected) return;
    setSessionFormat(selected);
    router.push("/app/editor");
  }

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link href="/app/extract" className="text-sm text-ink/50 hover:text-ink transition-colors mb-4 inline-flex items-center gap-1">
            ← Back to concepts
          </Link>
          <h1 className="font-cabinet font-bold text-3xl text-ink mt-2 mb-1">
            Pick a format
          </h1>
          <p className="text-ink/60">How do you want to post this?</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {FORMATS.map((format) => (
            <button
              key={format.type}
              onClick={() => setSelected(format.type)}
              className={`text-left rounded-2xl border-2 overflow-hidden transition-all focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 ${
                selected === format.type
                  ? "border-coral shadow-lg shadow-coral/10 scale-[1.02]"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              {/* Preview thumbnail */}
              <div className="bg-paper border-b border-gray-100 h-28">
                {format.preview}
              </div>

              <div className="p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{format.emoji}</span>
                  <h3 className={`font-cabinet font-semibold text-base ${selected === format.type ? "text-coral" : "text-ink"}`}>
                    {format.label}
                  </h3>
                  {selected === format.type && <span className="ml-auto text-coral text-sm">✓</span>}
                </div>
                <p className="text-xs text-ink/50 leading-relaxed">{format.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleProceed}
          disabled={!selected}
          className="w-full bg-coral text-white font-bold py-4 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 shadow-lg shadow-coral/20"
        >
          {selected ? `Continue with ${FORMATS.find(f => f.type === selected)?.label} →` : "Select a format to continue"}
        </button>
      </main>
    </div>
  );
}
