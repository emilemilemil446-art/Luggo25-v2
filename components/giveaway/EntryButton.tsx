"use client";

import { useState } from "react";

interface EntryButtonProps {
  slug: string;
  hasEntered: boolean;
  isEnded: boolean;
  isAuthenticated: boolean;
  onLoginClick?: () => void;
  className?: string;
}

export function EntryButton({
  slug,
  hasEntered,
  isEnded,
  isAuthenticated,
  onLoginClick,
  className = "",
}: EntryButtonProps) {
  const [loading, setLoading] = useState(false);
  const [entered, setEntered] = useState(hasEntered);
  const [error, setError] = useState<string | null>(null);

  if (isEnded) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-[var(--radius-button)] border border-text-dim/30 bg-text-dim/10 px-6 py-3 text-sm font-semibold text-text-dim ${className}`}
      >
        Giveaway Ended
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <button
        type="button"
        onClick={onLoginClick ?? (() => (window.location.href = "/login"))}
        className={`group inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] border border-border-gold px-6 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold/10 ${className}`}
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
        </svg>
        Sign in to Enter
      </button>
    );
  }

  if (entered) {
    return (
      <div
        className={`inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] border border-green-500/40 bg-green-500/10 px-6 py-3 text-sm font-semibold text-green-400 ${className}`}
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
        </svg>
        Entered
      </div>
    );
  }

  async function handleEnter() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/giveaway/${slug}/enter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source: "free" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to enter");
        return;
      }
      setEntered(true);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleEnter}
        disabled={loading}
        className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[var(--radius-button)] bg-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-bg-primary transition-all hover:bg-gold-light active:scale-[0.97] disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
      >
        {/* Shimmer effect */}
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        <span className="relative">
          {loading ? "Entering..." : "Enter Free"}
        </span>
      </button>
      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}
