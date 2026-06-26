"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import HighlighterStroke from "@/components/HighlighterStroke";

const FAQ_ITEMS = [
  {
    q: "Will it ever make something up?",
    a: "No. Syllabit only generates content from what you actually uploaded. Every concept is tagged — yellow means it's directly from your notes, coral means you should double-check it before posting. We never add outside facts, statistics, or examples not in your source material.",
  },
  {
    q: "What file types can I upload?",
    a: "You can paste text directly, or upload images of your notes (JPG, PNG, WEBP). PDF support is available on Pro. The text extraction is tuned for handwritten notes, typed docs, and slides.",
  },
  {
    q: "Can I match my own aesthetic?",
    a: "Yes. The brand kit in Settings lets you set your own colors, fonts, and template style. Pro users get the full template library including dark mode, pastel, and minimal variants.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes — 5 conversions per month, 3 templates, with a small watermark. No credit card needed to get started.",
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [heroAnimated, setHeroAnimated] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setHeroAnimated(true), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-paper font-inter text-ink">
      {/* ─── Navigation ─── */}
      <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-md border-b border-ink/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2 font-cabinet font-bold text-xl">
            <span className="w-8 h-8 rounded-lg bg-highlighter flex items-center justify-center text-ink text-sm font-black">S</span>
            Syllabit
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm text-ink/60 hover:text-ink transition-colors">How it works</a>
            <a href="#pricing" className="text-sm text-ink/60 hover:text-ink transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-ink/60 hover:text-ink transition-colors">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/app/dashboard" className="text-sm font-medium text-ink/70 hover:text-ink transition-colors hidden sm:block">
              Sign in
            </Link>
            <Link
              href="/app/upload"
              className="relative bg-coral text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-coral/90 transition-all focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 overflow-hidden group"
            >
              Try it free
              <span className="absolute bottom-0 left-[-4px] right-[-4px] h-1.5 opacity-65 rounded-full bg-white/30 group-hover:opacity-80 transition-opacity" />
            </Link>
          </div>
        </div>
      </header>

      {/* ─── Hero ─── */}
      <section ref={heroRef} className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
        {/* Animated hero highlighter across the seam */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-16 pointer-events-none"
          style={{ zIndex: 10 }}
        >
          <svg
            viewBox="0 0 1200 60"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,32 C100,28 200,36 300,30 C400,24 500,38 600,30 C700,22 800,36 900,28 C1000,20 1100,34 1200,28"
              fill="none"
              stroke="#FFD93D"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.5"
              strokeDasharray="1200"
              strokeDashoffset={heroAnimated ? "0" : "1200"}
              style={{
                transition: "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              className="reduce-motion-hidden"
            />
          </svg>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Messy notebook */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl p-6 rotate-[-1.5deg] border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-coral/40" />
                <div className="w-3 h-3 rounded-full bg-highlighter/60" />
                <div className="w-3 h-3 rounded-full bg-sage/40" />
                <span className="ml-2 text-xs font-mono text-ink/40">study_notes.txt</span>
              </div>
              {/* Simulated messy handwritten note */}
              <div className="space-y-2 font-mono text-sm text-ink/80">
                <div className="relative">
                  <span className="bg-highlighter/40 px-1">1NF = atomic values, no repeating groups</span>
                </div>
                <div className="text-ink/50 text-xs">← what does fully dependent mean exactly??</div>
                <div className="relative mt-3">
                  <span className="bg-highlighter/30 px-1">2NF removes partial dependency</span>
                </div>
                <div className="text-ink/50 text-xs">*check textbook pg 47*</div>
                <div className="mt-3 bg-coral/10 border-l-2 border-coral/40 pl-2">
                  <span className="text-xs">3NF → no transitive dep.</span>
                </div>
                <div className="text-ink/50 text-xs">BCNF = 3.5NF? check this!!</div>
                <div className="mt-4 border-t border-dashed border-gray-200 pt-3">
                  <p className="text-xs text-ink/40 italic">exam tmrw 😭 pls understand this</p>
                </div>
              </div>
            </div>

            {/* Floating annotation */}
            <div className="absolute -top-3 -right-3 bg-highlighter text-ink text-xs font-semibold px-3 py-1.5 rounded-full shadow-md rotate-[2deg]">
              your actual notes
            </div>
          </div>

          {/* Right — Clean carousel */}
          <div className="relative">
            <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
              {[
                { n: "01", title: "Database Normalization", body: "The process of organizing data to reduce redundancy & improve integrity.", color: "bg-highlighter" },
                { n: "02", title: "1NF", body: "Atomic values only. No repeating groups. Every row unique.", color: "bg-sage/30" },
                { n: "03", title: "2NF", body: "Builds on 1NF. Every non-key attribute fully depends on the primary key.", color: "bg-coral/15" },
              ].map((slide) => (
                <div
                  key={slide.n}
                  className={`snap-start flex-none w-48 sm:w-56 ${slide.color} rounded-2xl p-5 shadow-lg`}
                >
                  <p className="font-mono text-xs text-ink/50 mb-2">{slide.n}</p>
                  <h3 className="font-cabinet font-bold text-ink text-base mb-2">{slide.title}</h3>
                  <p className="text-ink/70 text-xs leading-relaxed">{slide.body}</p>
                  <div className="mt-4 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-ink/20" />
                    <span className="text-[10px] font-mono text-ink/40">syllabit</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-3 -left-3 bg-sage text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md rotate-[-1.5deg]">
              ready to post ✓
            </div>
          </div>
        </div>

        {/* Headline block */}
        <div className="mt-16 max-w-3xl">
          <h1 className="font-cabinet font-bold text-4xl sm:text-5xl lg:text-6xl text-ink leading-tight mb-4">
            You already{" "}
            <HighlighterStroke variant="yellow" animated={heroAnimated}>
              studied this.
            </HighlighterStroke>{" "}
            <br />
            Now post it.
          </h1>
          <p className="text-lg sm:text-xl text-ink/60 max-w-xl mb-8">
            Syllabit turns your own notes, slides, and flashcards into carousels and reels — grounded in exactly what you wrote, nothing you didn&apos;t.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/app/upload"
              className="inline-flex items-center justify-center gap-2 bg-coral text-white font-semibold px-7 py-3.5 rounded-xl text-base hover:bg-coral/90 transition-all focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 shadow-lg shadow-coral/25"
            >
              Try it free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8.293 2.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L11.586 9H2a1 1 0 110-2h9.586L8.293 3.707a1 1 0 010-1.414z" />
              </svg>
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 border border-ink/20 text-ink font-medium px-7 py-3.5 rounded-xl text-base hover:bg-white hover:border-ink/40 transition-all"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>

      {/* ─── Problem ─── */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="font-cabinet font-bold text-3xl sm:text-4xl text-ink mb-4">
              You&apos;re doing{" "}
              <HighlighterStroke variant="coral">the work twice.</HighlighterStroke>
            </h2>
            <p className="text-ink/60 text-lg mb-8">
              You study your pharmacology notes for 3 hours. Then you spend another 2 hours turning the same content into carousels, reel scripts, and captions for your studygram. Same material, twice the time.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-paper rounded-2xl p-6">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="font-cabinet font-semibold text-ink mb-2">You study</h3>
              <p className="text-sm text-ink/60">You create notes, diagrams, and summaries to actually understand the topic.</p>
            </div>
            <div className="bg-paper rounded-2xl p-6">
              <div className="text-3xl mb-3">😮‍💨</div>
              <h3 className="font-cabinet font-semibold text-ink mb-2">You reformat</h3>
              <p className="text-sm text-ink/60">You manually rewrite, resize, and redesign the same content — for a different audience.</p>
            </div>
            <div className="bg-coral/10 border border-coral/20 rounded-2xl p-6">
              <div className="font-mono text-3xl font-bold text-coral mb-3">5+</div>
              <h3 className="font-cabinet font-semibold text-ink mb-2">
                <span className="font-mono text-sm font-normal text-ink/50 block mb-1">HOURS/WEEK</span>
                lost to reformatting notes into posts
              </h3>
              <p className="text-sm text-ink/60">Time that could have gone into studying, sleeping, or just living.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="font-cabinet font-bold text-3xl sm:text-4xl text-ink mb-3">
              From notebook to feed in{" "}
              <HighlighterStroke variant="yellow">four steps.</HighlighterStroke>
            </h2>
            <p className="text-ink/60 text-lg">No prompt engineering. No blank-page anxiety.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: "01", icon: "⬆️", title: "Upload your notes", desc: "Paste text, upload an image, or drop a PDF. Any format your notes are already in." },
              { n: "02", icon: "🔍", title: "Syllabit extracts what's in them", desc: "The AI reads your content and surfaces 5–7 key concepts, each tagged as verified or to-check." },
              { n: "03", icon: "🎨", title: "Pick a format", desc: "Choose Instagram carousel, reel script, or caption-only. Your brand kit applies automatically." },
              { n: "04", icon: "📤", title: "Edit, export, or post", desc: "Inline-edit every slide, download as images, copy captions, or mock-schedule to Instagram." },
            ].map((step) => (
              <div key={step.n} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 group hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold text-ink/30">{step.n}</span>
                  <div className="w-10 h-10 rounded-xl bg-paper flex items-center justify-center text-xl">{step.icon}</div>
                </div>
                <h3 className="font-cabinet font-semibold text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Differentiation ─── */}
      <section className="bg-ink py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-cabinet font-bold text-3xl sm:text-4xl text-white mb-3">
              Other AI tools write content{" "}
              <span className="text-ink/50 line-through decoration-coral">about your topic.</span>
            </h2>
            <p className="text-xl text-white/80">
              Syllabit only writes content that&apos;s{" "}
              <HighlighterStroke variant="yellow">in your notes.</HighlighterStroke>
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="font-cabinet font-semibold text-white/70 mb-4 flex items-center gap-2">
                <span className="text-ink/40">⚠️</span> Generic AI carousel tools
              </h3>
              <ul className="space-y-3 text-sm text-white/50">
                {[
                  "Generate from a topic/prompt you type",
                  "Can invent facts not in your syllabus",
                  "No awareness of what you actually studied",
                  "Dangerous for education credibility",
                  "Output requires heavy fact-checking",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 items-start">
                    <span className="text-coral mt-0.5 shrink-0">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-highlighter/10 border-2 border-highlighter/40 rounded-2xl p-6">
              <h3 className="font-cabinet font-semibold text-white mb-4 flex items-center gap-2">
                <span>✦</span> Syllabit
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                {[
                  "Generates only from what you uploaded",
                  "Flags uncertain info with 'Verify this'",
                  "Grounded in your own syllabus & terms",
                  "Safe to post — no invented facts",
                  "Preserves your own terminology",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 items-start">
                    <span className="text-highlighter mt-0.5 shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Product preview ─── */}
      <section className="py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="font-cabinet font-bold text-3xl sm:text-4xl text-ink mb-3">
              Built for how you already work
            </h2>
            <p className="text-ink/60">Upload notes → see extracted concepts → post</p>
          </div>

          {/* Flatlay of screens */}
          <div className="relative h-72 sm:h-96 flex items-center justify-center">
            {/* Screen 1 — Upload */}
            <div className="absolute w-48 sm:w-56 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 rotate-[-4deg] translate-x-[-120px] sm:translate-x-[-160px] translate-y-4 z-10">
              <p className="font-mono text-xs text-ink/40 mb-2">Upload</p>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-3 text-center">
                <div className="text-2xl mb-1">📄</div>
                <p className="text-xs text-ink/50">Drop notes here</p>
              </div>
              <div className="mt-2 bg-paper rounded p-2">
                <p className="text-[10px] font-mono text-ink/50 truncate">1NF: atomic values, no rep...</p>
              </div>
            </div>

            {/* Screen 2 — Extract (center, front) */}
            <div className="relative bg-white rounded-xl shadow-2xl border border-gray-100 p-4 w-52 sm:w-64 z-20">
              <p className="font-mono text-xs text-ink/40 mb-3">Extraction</p>
              <div className="space-y-2">
                {[
                  { text: "1NF: atomic values, no repeating groups", status: "grounded" },
                  { text: "2NF: full dependency on primary key", status: "grounded" },
                  { text: "BCNF taught before or after 4NF?", status: "verify" },
                ].map((item, i) => (
                  <div key={i} className={`text-[11px] px-2 py-1.5 rounded-lg flex items-start gap-2 ${item.status === "grounded" ? "bg-highlighter/20" : "bg-coral/10"}`}>
                    <span className={`shrink-0 font-mono text-[9px] px-1.5 py-0.5 rounded font-semibold ${item.status === "grounded" ? "bg-highlighter text-ink" : "bg-coral text-white"}`}>
                      {item.status === "grounded" ? "✓" : "!"}
                    </span>
                    <span className="text-ink/70">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Screen 3 — Editor */}
            <div className="absolute w-48 sm:w-56 bg-white rounded-xl shadow-2xl border border-gray-100 p-4 rotate-[3.5deg] translate-x-[120px] sm:translate-x-[160px] translate-y-2 z-10">
              <p className="font-mono text-xs text-ink/40 mb-2">Editor</p>
              <div className="flex gap-1.5 overflow-x-hidden">
                {["01", "02", "03"].map((n) => (
                  <div key={n} className={`flex-none w-14 rounded-lg p-2 ${n === "01" ? "bg-highlighter" : "bg-paper"}`}>
                    <p className="font-mono text-[8px] text-ink/50 mb-1">{n}</p>
                    <div className="h-1 bg-ink/20 rounded mb-1" />
                    <div className="h-1 bg-ink/10 rounded w-3/4" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Persona ─── */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-cabinet font-bold text-3xl sm:text-4xl text-ink mb-10 text-center">
            Built for creators like{" "}
            <HighlighterStroke variant="yellow">Ananya.</HighlighterStroke>
          </h2>

          <div className="max-w-2xl mx-auto bg-paper rounded-2xl p-8 border border-gray-100">
            <div className="flex items-start gap-5 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-highlighter to-sage flex items-center justify-center text-2xl shrink-0">
                👩‍🎓
              </div>
              <div>
                <h3 className="font-cabinet font-bold text-ink text-lg">Ananya</h3>
                <p className="text-ink/60 text-sm">2nd-year B.Pharm student · 40k-follower pharmacology studygram</p>
              </div>
            </div>

            <blockquote className="text-ink/80 text-base leading-relaxed mb-6 italic border-l-3 border-highlighter pl-4">
              &ldquo;I&apos;d spend 3 hours making notes for my pharmacology exam and then another 2 hours rewriting the same stuff into carousels. The worst part — I couldn&apos;t even use AI tools because they&apos;d add drug interactions that weren&apos;t in my syllabus. One wrong post and my followers would call me out.&rdquo;
            </blockquote>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-coral/10 rounded-xl p-4 text-center">
                <p className="font-mono text-2xl font-bold text-coral">5 hrs</p>
                <p className="text-xs text-ink/60 mt-1">lost per week to reformatting</p>
              </div>
              <div className="bg-sage/20 rounded-xl p-4 text-center">
                <p className="font-mono text-2xl font-bold text-sage">30 min</p>
                <p className="text-xs text-ink/60 mt-1">with Syllabit, same output</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section id="pricing" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-cabinet font-bold text-3xl sm:text-4xl text-ink mb-3">
              Free to try.{" "}
              <HighlighterStroke variant="coral">₹99</HighlighterStroke> to never run out.
            </h2>
            <p className="text-ink/60">No credit card needed to start.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Free */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <p className="font-mono text-xs font-bold text-ink/40 tracking-wider mb-2">FREE</p>
              <p className="font-cabinet font-bold text-4xl text-ink mb-1">₹0</p>
              <p className="text-ink/50 text-sm mb-6">per month</p>
              <ul className="space-y-3 text-sm text-ink/70 mb-8">
                {[
                  "5 conversions per month",
                  "3 templates",
                  "Carousel + Caption format",
                  "Small watermark on exports",
                  "Text upload",
                ].map((f) => (
                  <li key={f} className="flex gap-2.5 items-center">
                    <span className="text-sage">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/app/upload"
                className="block text-center border-2 border-ink/20 text-ink font-semibold py-3 rounded-xl hover:bg-paper transition-colors focus:outline-none focus:ring-2 focus:ring-ink/40 focus:ring-offset-2"
              >
                Get started free
              </Link>
            </div>

            {/* Pro */}
            <div className="bg-ink rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-highlighter text-ink text-xs font-bold px-2 py-1 rounded-full">
                POPULAR
              </div>
              <p className="font-mono text-xs font-bold text-white/40 tracking-wider mb-2">PRO</p>
              <p className="font-cabinet font-bold text-4xl text-white mb-1">₹99</p>
              <p className="text-white/50 text-sm mb-6">per month</p>
              <ul className="space-y-3 text-sm text-white/70 mb-8">
                {[
                  "Unlimited conversions",
                  "Full template library",
                  "Carousel, Reel + Caption formats",
                  "No watermark",
                  "Saved brand kit",
                  "Batch upload",
                  "Basic performance stats",
                ].map((f) => (
                  <li key={f} className="flex gap-2.5 items-center">
                    <span className="text-highlighter">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="relative w-full bg-coral text-white font-semibold py-3 rounded-xl hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-ink overflow-hidden">
                Upgrade to Pro
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 rounded-full" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="bg-white py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="font-cabinet font-bold text-3xl text-ink mb-10 text-center">
            Common questions
          </h2>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left px-5 py-4 gap-3 hover:bg-paper transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-coral"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-cabinet font-semibold text-ink text-sm">{item.q}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className={`shrink-0 text-ink/40 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                  >
                    <path d="M8 10.586L2.707 5.293a1 1 0 00-1.414 1.414l6 6a1 1 0 001.414 0l6-6a1 1 0 00-1.414-1.414L8 10.586z" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-ink/60 leading-relaxed border-t border-gray-100">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-cabinet font-bold text-4xl sm:text-5xl text-ink mb-4">
            Your notes are already written.
          </h2>
          <p className="text-ink/60 text-lg mb-8">
            Turn them into content in the time it takes to make chai.
          </p>
          <Link
            href="/app/upload"
            className="inline-flex items-center gap-2 bg-coral text-white font-bold text-base px-8 py-4 rounded-xl hover:bg-coral/90 transition-all shadow-xl shadow-coral/30 focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
          >
            Try Syllabit free — no card needed
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.293 2.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L11.586 9H2a1 1 0 110-2h9.586L8.293 3.707a1 1 0 010-1.414z" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-gray-200 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-cabinet font-bold text-ink">
            <span className="w-6 h-6 rounded bg-highlighter flex items-center justify-center text-xs font-black">S</span>
            Syllabit
          </div>
          <p className="text-xs text-ink/40">Built for India&apos;s student creators · © {new Date().getFullYear()}</p>
          <div className="flex gap-5 text-xs text-ink/40">
            <a href="#" className="hover:text-ink transition-colors">Privacy</a>
            <a href="#" className="hover:text-ink transition-colors">Terms</a>
            <a href="mailto:hello@syllabit.in" className="hover:text-ink transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
