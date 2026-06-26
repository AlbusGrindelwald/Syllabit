"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/app/dashboard" },
  { label: "Upload", href: "/app/upload" },
  { label: "Settings", href: "/app/settings" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-cabinet font-bold text-xl text-ink">
          <span className="w-7 h-7 rounded-md bg-highlighter flex items-center justify-center text-ink text-sm font-black">S</span>
          Syllabit
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "text-coral"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/app/upload"
            className="bg-coral text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
          >
            + New Post
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-coral"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <div className="w-5 h-0.5 bg-ink mb-1.5 transition-all" style={{ transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none" }} />
          <div className="w-5 h-0.5 bg-ink mb-1.5 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-ink transition-all" style={{ transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block py-2 text-sm font-medium ${
                pathname === item.href ? "text-coral" : "text-ink/70"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/app/upload"
            className="block text-center bg-coral text-white text-sm font-semibold px-4 py-2 rounded-lg mt-2"
            onClick={() => setMenuOpen(false)}
          >
            + New Post
          </Link>
        </div>
      )}
    </nav>
  );
}
