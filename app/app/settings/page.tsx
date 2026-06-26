"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import { getUser, saveUser } from "@/lib/storage";
import { BrandKit } from "@/lib/types";

const FONT_OPTIONS = ["Inter", "Cabinet Grotesk", "IBM Plex Mono", "Georgia", "System UI"];
const TEMPLATE_OPTIONS = [
  { id: "minimal", label: "Minimal", desc: "Clean white cards, yellow accent" },
  { id: "dark", label: "Dark Scholar", desc: "Navy background, gold highlights" },
  { id: "sage", label: "Sage Notes", desc: "Soft green palette, calm feel" },
  { id: "coral", label: "Coral Pop", desc: "Bold coral, high-energy" },
];

export default function SettingsPage() {
  const [brandKit, setBrandKit] = useState<BrandKit>({
    primaryColor: "#FFD93D",
    accentColor: "#FF5C4D",
    fontFamily: "Inter",
    template: "minimal",
    aesthetic: "Syllabit Default",
  });
  const [saved, setSaved] = useState(false);
  const [topic, setTopic] = useState("");
  const [plan, setPlan] = useState<"free" | "pro">("free");

  useEffect(() => {
    const user = getUser();
    setBrandKit(user.brandKit);
    setTopic(user.topic);
    setPlan(user.plan);
  }, []);

  function updateBrandKit(key: keyof BrandKit, value: string) {
    setBrandKit((prev) => ({ ...prev, [key]: value }));
  }

  function handleSave() {
    saveUser({ brandKit, topic });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="min-h-screen bg-paper">
      <NavBar />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8">
          <Link href="/app/dashboard" className="text-sm text-ink/50 hover:text-ink transition-colors mb-4 inline-flex items-center gap-1">
            ← Dashboard
          </Link>
          <h1 className="font-cabinet font-bold text-3xl text-ink mt-2 mb-1">Settings</h1>
          <p className="text-ink/60">Manage your brand kit, topic, and plan.</p>
        </div>

        <div className="space-y-5">
          {/* Plan */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-cabinet font-semibold text-ink mb-4">Plan</h2>
            <div className="flex items-center justify-between p-4 rounded-xl bg-paper">
              <div>
                <p className="font-mono text-sm font-bold text-ink uppercase">{plan}</p>
                <p className="text-xs text-ink/50">{plan === "free" ? "5 conversions/month · 3 templates" : "Unlimited · Full library"}</p>
              </div>
              {plan === "free" && (
                <button
                  onClick={() => {
                    saveUser({ plan: "pro" });
                    setPlan("pro");
                    alert("🎉 Pro unlocked! (Mocked — no real charge)");
                  }}
                  className="bg-coral text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
                >
                  Upgrade to Pro
                </button>
              )}
            </div>
          </div>

          {/* Topic */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-cabinet font-semibold text-ink mb-4">Content topic</h2>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Pharmacology, Engineering, UPSC..."
              className="w-full bg-paper border border-gray-200 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-coral focus:border-transparent"
            />
          </div>

          {/* Brand Kit */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-cabinet font-semibold text-ink mb-4">Brand kit</h2>

            {/* Colors */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              <div>
                <label className="font-mono text-xs text-ink/40 block mb-2">PRIMARY COLOR</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={brandKit.primaryColor}
                    onChange={(e) => updateBrandKit("primaryColor", e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border border-gray-200"
                  />
                  <input
                    type="text"
                    value={brandKit.primaryColor}
                    onChange={(e) => updateBrandKit("primaryColor", e.target.value)}
                    className="flex-1 bg-paper border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-coral"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs text-ink/40 block mb-2">ACCENT COLOR</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={brandKit.accentColor}
                    onChange={(e) => updateBrandKit("accentColor", e.target.value)}
                    className="w-10 h-10 rounded-lg cursor-pointer border border-gray-200"
                  />
                  <input
                    type="text"
                    value={brandKit.accentColor}
                    onChange={(e) => updateBrandKit("accentColor", e.target.value)}
                    className="flex-1 bg-paper border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-coral"
                  />
                </div>
              </div>
            </div>

            {/* Font */}
            <div className="mb-5">
              <label className="font-mono text-xs text-ink/40 block mb-2">FONT FAMILY</label>
              <div className="flex flex-wrap gap-2">
                {FONT_OPTIONS.map((font) => (
                  <button
                    key={font}
                    onClick={() => updateBrandKit("fontFamily", font)}
                    className={`px-3 py-1.5 rounded-lg text-sm border-2 transition-all focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 ${
                      brandKit.fontFamily === font
                        ? "border-coral bg-coral/5 text-coral font-medium"
                        : "border-gray-200 text-ink/60 hover:border-gray-300"
                    }`}
                  >
                    {font}
                  </button>
                ))}
              </div>
            </div>

            {/* Template */}
            <div>
              <label className="font-mono text-xs text-ink/40 block mb-2">TEMPLATE</label>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATE_OPTIONS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => { updateBrandKit("template", t.id); updateBrandKit("aesthetic", t.label); }}
                    className={`text-left p-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 ${
                      brandKit.template === t.id
                        ? "border-coral bg-coral/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <p className={`text-sm font-medium ${brandKit.template === t.id ? "text-coral" : "text-ink"}`}>{t.label}</p>
                    <p className="text-xs text-ink/40 mt-0.5">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            className={`w-full font-bold py-4 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              saved
                ? "bg-sage text-white focus:ring-sage"
                : "bg-coral text-white hover:bg-coral/90 focus:ring-coral shadow-lg shadow-coral/20"
            }`}
          >
            {saved ? "✓ Settings saved!" : "Save settings"}
          </button>
        </div>
      </main>
    </div>
  );
}
