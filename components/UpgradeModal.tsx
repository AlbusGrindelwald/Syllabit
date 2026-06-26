"use client";

import { useEffect } from "react";
import Link from "next/link";

interface UpgradeModalProps {
  onClose: () => void;
}

export default function UpgradeModal({ onClose }: UpgradeModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 z-10">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-ink/40 hover:text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-coral rounded"
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
          </svg>
        </button>

        {/* Badge */}
        <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FF5C4D" strokeWidth="2">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>

        <h2 id="upgrade-title" className="font-cabinet font-bold text-2xl text-ink mb-2">
          You&apos;ve used your free conversions
        </h2>
        <p className="text-ink/60 text-sm mb-6">
          Upgrade to Pro for ₹99/month and get unlimited conversions, the full template library, and your saved brand kit.
        </p>

        {/* Plans */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {/* Free */}
          <div className="border border-gray-200 rounded-xl p-4">
            <p className="font-mono text-xs text-ink/50 mb-1">FREE</p>
            <p className="font-cabinet font-bold text-xl text-ink mb-3">₹0<span className="text-sm font-normal text-ink/40">/mo</span></p>
            <ul className="space-y-1.5 text-xs text-ink/70">
              <li className="flex gap-1.5"><span className="text-sage">✓</span> 5 conversions/month</li>
              <li className="flex gap-1.5"><span className="text-sage">✓</span> 3 templates</li>
              <li className="flex gap-1.5"><span className="text-ink/30">✗</span> Watermark</li>
            </ul>
          </div>

          {/* Pro */}
          <div className="border-2 border-coral rounded-xl p-4 bg-coral/5">
            <p className="font-mono text-xs text-coral mb-1">PRO</p>
            <p className="font-cabinet font-bold text-xl text-ink mb-3">₹99<span className="text-sm font-normal text-ink/40">/mo</span></p>
            <ul className="space-y-1.5 text-xs text-ink/70">
              <li className="flex gap-1.5"><span className="text-sage">✓</span> Unlimited conversions</li>
              <li className="flex gap-1.5"><span className="text-sage">✓</span> Full template library</li>
              <li className="flex gap-1.5"><span className="text-sage">✓</span> Saved brand kit</li>
              <li className="flex gap-1.5"><span className="text-sage">✓</span> Batch upload</li>
            </ul>
          </div>
        </div>

        <button
          className="w-full relative bg-coral text-white font-semibold py-3 rounded-xl hover:bg-coral/90 transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 overflow-hidden"
          onClick={() => alert("Payment is mocked — Pro features unlocked for demo!")}
        >
          <span className="relative z-10">Upgrade to Pro — ₹99/month</span>
          <span className="absolute bottom-0 left-[-4px] right-[-4px] h-1.5 bg-coral/40 opacity-65 rounded-full" />
        </button>

        <p className="text-center text-xs text-ink/40 mt-3">Cancel anytime · No hidden fees</p>
      </div>
    </div>
  );
}
