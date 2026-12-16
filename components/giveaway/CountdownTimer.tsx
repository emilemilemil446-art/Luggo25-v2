"use client";

import { useState, useEffect } from "react";

interface CountdownTimerProps {
  endsAt: string;
  className?: string;
}

function getTimeLeft(endsAt: string) {
  const diff = new Date(endsAt).getTime() - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    totalMs: diff,
  };
}

export function CountdownTimer({ endsAt, className = "" }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(endsAt));

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = getTimeLeft(endsAt);
      setTimeLeft(remaining);
      if (!remaining) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [endsAt]);

  if (!timeLeft) {
    return (
      <div className={`inline-flex items-center gap-1.5 rounded-full border border-text-dim/30 bg-text-dim/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-text-dim ${className}`}>
        Ended
      </div>
    );
  }

  const isUrgent = timeLeft.totalMs < 24 * 60 * 60 * 1000;

  const segments = [
    { value: timeLeft.days, label: "D" },
    { value: timeLeft.hours, label: "H" },
    { value: timeLeft.minutes, label: "M" },
    { value: timeLeft.seconds, label: "S" },
  ];

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {segments.map((seg, i) => (
        <div key={seg.label} className="flex items-center gap-1.5">
          <div
            className={`flex min-w-[2.5rem] flex-col items-center rounded-lg px-2 py-1.5 ${
              isUrgent
                ? "bg-gold/15 border border-gold/30"
                : "bg-bg-secondary border border-border-subtle"
            }`}
          >
            <span
              className={`text-sm font-bold tabular-nums leading-none ${
                isUrgent ? "text-gold" : "text-text-primary"
              }`}
            >
              {String(seg.value).padStart(2, "0")}
            </span>
            <span
              className={`mt-0.5 text-[10px] font-medium uppercase ${
                isUrgent ? "text-gold/70" : "text-text-dim"
              }`}
            >
              {seg.label}
            </span>
          </div>
          {i < segments.length - 1 && (
            <span className={`text-xs font-bold ${isUrgent ? "text-gold/50" : "text-text-dim/50"}`}>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
