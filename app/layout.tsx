import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Syllabit — Turn Your Notes Into Posts",
  description:
    "Syllabit turns your own study notes, slides, and flashcards into Instagram carousels and reel scripts — grounded in exactly what you wrote, nothing you didn't.",
  keywords: ["studygram", "study notes", "AI carousel", "Instagram content", "student creator"],
  openGraph: {
    title: "Syllabit — Turn Your Notes Into Posts",
    description: "The AI content tool for student creators. Upload notes, get carousels.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F5F6FA" />
      </head>
      <body className="min-h-screen antialiased" style={{ backgroundColor: "var(--color-paper)", color: "var(--color-ink)", fontFamily: "var(--font-inter)" }}>
        {children}
      </body>
    </html>
  );
}
