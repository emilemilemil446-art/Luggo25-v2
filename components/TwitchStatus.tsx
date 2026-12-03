"use client";

import { useEffect, useState } from "react";

type TwitchState =
  | { status: "loading" }
  | { status: "live"; title: string; viewer_count: number; game_name: string }
  | { status: "offline" }
  | { status: "error" };

export function TwitchStatus() {
  const [state, setState] = useState<TwitchState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function fetchStatus() {
      try {
        const res = await fetch("/api/twitch-status");
        if (!res.ok) {
          if (!cancelled) setState({ status: "error" });
          return;
        }
        const data = await res.json();
        if (!cancelled) {
          if (data.status === "live") {
            setState({
              status: "live",
              title: data.title,
              viewer_count: data.viewer_count,
              game_name: data.game_name,
            });
          } else if (data.status === "offline") {
            setState({ status: "offline" });
          } else {
            setState({ status: "error" });
          }
        }
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    }

    fetchStatus();

    // Re-check every 60 seconds
    const interval = setInterval(fetchStatus, 60_000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  /* ---- Loading skeleton ---- */
  if (state.status === "loading") {
    return (
      <div className="mt-8 flex items-center justify-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-border-subtle bg-bg-card/60 px-5 py-2.5 backdrop-blur-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-text-dim animate-pulse" />
          <span className="text-sm text-text-dim">
            Checking stream status&hellip;
          </span>
        </div>
      </div>
    );
  }

  /* ---- LIVE ---- */
  if (state.status === "live") {
    return (
      <div className="mt-8 flex items-center justify-center">
        <a
          href="https://www.twitch.tv/luggo25"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-red-500/40 bg-red-500/10 px-5 py-2.5 backdrop-blur-sm transition-all hover:border-red-500/60 hover:bg-red-500/15"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
          </span>
          <span className="text-sm font-semibold text-red-400">LIVE NOW</span>
          <span className="hidden text-sm text-text-secondary sm:inline">
            &mdash; {state.title}
          </span>
          <svg
            className="ml-1 h-4 w-4 text-text-dim transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </div>
    );
  }

  /* ---- OFFLINE ---- */
  if (state.status === "offline") {
    return (
      <div className="mt-8 flex items-center justify-center">
        <a
          href="https://www.twitch.tv/luggo25"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full border border-border-subtle bg-bg-card/60 px-5 py-2.5 backdrop-blur-sm transition-all hover:border-border-gold"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-text-dim" />
          <span className="text-sm text-text-secondary">Currently Offline</span>
          <span className="hidden text-sm font-medium text-gold transition-colors group-hover:text-gold-light sm:inline">
            &mdash; Follow on Twitch
          </span>
          <svg
            className="ml-1 h-4 w-4 text-gold transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </div>
    );
  }

  /* ---- ERROR / fallback (no credentials configured) ---- */
  return (
    <div className="mt-8 flex items-center justify-center">
      <a
        href="https://www.twitch.tv/luggo25"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-3 rounded-full border border-border-subtle bg-bg-card/60 px-5 py-2.5 backdrop-blur-sm transition-all hover:border-[#9146FF]/40 hover:bg-[#9146FF]/5"
      >
        {/* Twitch icon */}
        <svg
          className="h-4 w-4 text-[#9146FF]"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
        </svg>
        <span className="text-sm font-medium text-[#9146FF] transition-colors group-hover:text-[#a970ff]">
          Follow on Twitch
        </span>
        <svg
          className="ml-1 h-4 w-4 text-[#9146FF] transition-transform group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </a>
    </div>
  );
}
