# Syllabit

> **Turn your study notes into ready-to-post content — grounded in exactly what you wrote, nothing you didn't.**

Syllabit is a micro-SaaS for Indian student creators (studygram / studytok). It takes your own notes, slides, or flashcards and generates Instagram carousels, reel scripts, and captions using the Gemini AI — but **only from what you actually uploaded**. Every concept is tagged as grounded in your notes or flagged for verification.

---

## ✨ Features

- **Upload notes** — drag-and-drop image, paste text, or try the built-in sample note
- **AI extraction** — Gemini 2.5 Flash reads your notes and extracts 5–7 carousel-ready concepts
- **Grounded tagging** — every concept is tagged 🟡 "From your notes" or 🔴 "Verify this"
- **Format picker** — Carousel (5–7 slides), Reel script (Hook/Body/CTA), or Caption-only
- **Inline editor** — edit every slide before exporting, brand kit auto-applied
- **Export** — download slides as 1080×1080 PNG, copy caption + hashtags, mock-schedule to Instagram
- **Brand kit** — custom colors, fonts, and templates saved to localStorage
- **Free / Pro tiers** — mocked upgrade flow (no real payments)
- **No database** — all state in React + localStorage / sessionStorage

---

## 🛠 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 |
| AI | `@google/genai` → `gemini-2.5-flash` |
| Fonts | Cabinet Grotesk (Fontshare), Inter, IBM Plex Mono |
| State | React state + localStorage (no database) |
| Deploy | Vercel |

---

## 🚀 Local Development

### Prerequisites
- Node.js 20+ (see `.nvmrc`)
- A free [Gemini API key](https://aistudio.google.com)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/syllabit.git
cd syllabit

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Then edit .env.local and add your Gemini API key

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `GEMINI_API_KEY` | ✅ Yes | Your Google Gemini API key from [aistudio.google.com](https://aistudio.google.com) |

> ⚠️ **Never commit `.env.local`** — it's already in `.gitignore`. Use `.env.example` as the template.

---

## 📁 Project Structure

```
syllabit/
├── app/
│   ├── page.tsx                    # Landing page (marketing)
│   ├── layout.tsx                  # Root layout + SEO metadata
│   ├── globals.css                 # Design system (Tailwind v4 @theme tokens)
│   ├── api/
│   │   └── extract/route.ts        # Server-side Gemini API route
│   └── app/
│       ├── onboarding/page.tsx     # 2-step onboarding (topic + brand kit)
│       ├── dashboard/page.tsx      # Dashboard + recent posts grid
│       ├── upload/page.tsx         # Note upload (drag-drop, paste, sample)
│       ├── extract/page.tsx        # AI extraction + concept tagging
│       ├── format/page.tsx         # Format picker (Carousel / Reel / Caption)
│       ├── editor/page.tsx         # Inline editor + brand kit preview
│       ├── export/page.tsx         # PNG download + caption copy + mock schedule
│       └── settings/page.tsx       # Brand kit editor (colors, fonts, template)
├── components/
│   ├── HighlighterStroke.tsx       # Signature design element (yellow/coral SVG stroke)
│   ├── NavBar.tsx                  # App navigation bar
│   └── UpgradeModal.tsx            # Free-tier limit modal
├── lib/
│   ├── types.ts                    # Shared TypeScript types
│   ├── storage.ts                  # localStorage / sessionStorage helpers
│   ├── gemini.ts                   # GoogleGenAI client + extractFromNotes()
│   ├── sampleNote.ts               # Demo note (Database Normalization)
│   └── sampleResponse.ts           # Offline fallback slides
├── .env.example                    # Environment variable template
├── .nvmrc                          # Node.js version (20)
├── vercel.json                     # Vercel deployment config
└── package.json
```

---

## 🌐 Deploying to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual steps

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → import your repo
3. In **Environment Variables**, add:
   ```
   GEMINI_API_KEY = your_actual_api_key_here
   ```
4. Click **Deploy**

Vercel auto-detects Next.js — no additional configuration needed beyond the env var.

> ⚠️ **Important:** Set `GEMINI_API_KEY` in Vercel's Environment Variables dashboard. Without it, the app falls back to the sample response (no real AI extraction).

---

## 🎨 Design System

| Token | Color | Usage |
|---|---|---|
| `paper` | `#F5F6FA` | Page backgrounds |
| `surface` | `#FFFFFF` | Cards |
| `ink` | `#1A1F36` | All text |
| `highlighter` | `#FFD93D` | Grounded concepts, hero stroke |
| `coral` | `#FF5C4D` | CTAs, Verify badges, primary actions |
| `sage` | `#9CB380` | Success states, free-tier accent |

**Signature element:** Hand-drawn SVG highlighter strokes — yellow for grounded content, coral for CTAs and uncertain concepts.

---

## 🔐 API Key Security

- The Gemini API key is **server-side only** — it lives in `process.env.GEMINI_API_KEY` and is only accessed in `app/api/extract/route.ts`
- The client never sees the key
- If the API call fails or times out (6 seconds), the app silently falls back to `lib/sampleResponse.ts` so the demo never breaks

---

## 📝 Available Scripts

```bash
npm run dev      # Start development server (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📄 License

MIT — free to use and modify.

---

Built for India's student creators. ✦
