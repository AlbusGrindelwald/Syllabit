"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveUser, getUser } from "@/lib/storage";
import { BrandKit } from "@/lib/types";

const TOPICS = [
  { label: "Engineering", emoji: "⚙️" },
  { label: "Medicine", emoji: "🩺" },
  { label: "Law", emoji: "⚖️" },
  { label: "Competitive Exams", emoji: "📝" },
  { label: "Commerce", emoji: "📊" },
  { label: "Arts & Humanities", emoji: "🎨" },
  { label: "Other", emoji: "✦" },
];

const AESTHETICS: Array<{ name: string; desc: string; primaryColor: string; accentColor: string; fontFamily: string; template: string; preview: string }> = [
  { name: "Syllabit Default", desc: "Yellow highlights, clean white cards", primaryColor: "#FFD93D", accentColor: "#FF5C4D", fontFamily: "Inter", template: "minimal", preview: "bg-highlighter" },
  { name: "Dark Scholar", desc: "Navy & gold, premium feel", primaryColor: "#2D3561", accentColor: "#E8B86D", fontFamily: "Cabinet Grotesk", template: "dark", preview: "bg-[#2D3561]" },
  { name: "Sage Notes", desc: "Soft greens, calm and studious", primaryColor: "#9CB380", accentColor: "#F5F6FA", fontFamily: "Inter", template: "sage", preview: "bg-sage" },
  { name: "Coral Pop", desc: "Bold coral, high energy", primaryColor: "#FF5C4D", accentColor: "#FFD93D", fontFamily: "Cabinet Grotesk", template: "coral", preview: "bg-coral" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedTopic, setSelectedTopic] = useState("");
  const [selectedAesthetic, setSelectedAesthetic] = useState(AESTHETICS[0]);

  function handleTopicNext() {
    if (!selectedTopic) return;
    setStep(2);
  }

  function handleFinish() {
    const brandKit: BrandKit = {
      primaryColor: selectedAesthetic.primaryColor,
      accentColor: selectedAesthetic.accentColor,
      fontFamily: selectedAesthetic.fontFamily,
      template: selectedAesthetic.template,
      aesthetic: selectedAesthetic.name,
    };
    saveUser({ topic: selectedTopic, brandKit, onboarded: true });
    router.push("/app/dashboard");
  }

  return (
    <div className="min-h-screen bg-paper flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2 font-cabinet font-bold text-xl text-ink">
          <span className="w-7 h-7 rounded-md bg-highlighter flex items-center justify-center text-ink text-sm font-black">S</span>
          Syllabit
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-8 h-1.5 rounded-full ${step >= 1 ? "bg-coral" : "bg-gray-200"}`} />
          <div className={`w-8 h-1.5 rounded-full ${step >= 2 ? "bg-coral" : "bg-gray-200"}`} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          {step === 1 && (
            <div>
              <p className="font-mono text-xs text-ink/40 mb-2 tracking-wider">STEP 1 OF 2</p>
              <h1 className="font-cabinet font-bold text-3xl text-ink mb-2">
                What do you create content about?
              </h1>
              <p className="text-ink/60 mb-8">We&apos;ll tailor the extraction engine and templates to your subject.</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                {TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    onClick={() => setSelectedTopic(topic.label)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 ${
                      selectedTopic === topic.label
                        ? "border-coral bg-coral/5 shadow-sm"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <span className="text-2xl">{topic.emoji}</span>
                    <span className={`text-sm font-medium ${selectedTopic === topic.label ? "text-coral" : "text-ink/70"}`}>
                      {topic.label}
                    </span>
                  </button>
                ))}
              </div>

              <button
                onClick={handleTopicNext}
                disabled={!selectedTopic}
                className="w-full bg-coral text-white font-semibold py-3.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
              >
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <button onClick={() => setStep(1)} className="text-sm text-ink/50 hover:text-ink mb-4 transition-colors flex items-center gap-1">
                ← Back
              </button>
              <p className="font-mono text-xs text-ink/40 mb-2 tracking-wider">STEP 2 OF 2</p>
              <h1 className="font-cabinet font-bold text-3xl text-ink mb-2">
                Pick your aesthetic
              </h1>
              <p className="text-ink/60 mb-8">Your brand kit applies to every export. You can change it anytime in Settings.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {AESTHETICS.map((aesthetic) => (
                  <button
                    key={aesthetic.name}
                    onClick={() => setSelectedAesthetic(aesthetic)}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 ${
                      selectedAesthetic.name === aesthetic.name
                        ? "border-coral bg-coral/5"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-lg ${aesthetic.preview} shrink-0 shadow-sm`} />
                    <div>
                      <p className={`text-sm font-semibold ${selectedAesthetic.name === aesthetic.name ? "text-coral" : "text-ink"}`}>
                        {aesthetic.name}
                      </p>
                      <p className="text-xs text-ink/50">{aesthetic.desc}</p>
                    </div>
                    {selectedAesthetic.name === aesthetic.name && (
                      <span className="ml-auto text-coral shrink-0">✓</span>
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={handleFinish}
                className="w-full bg-coral text-white font-semibold py-3.5 rounded-xl hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
              >
                Let&apos;s go →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
