"use client";

import Link from "next/link";
import { useState } from "react";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "error"; message: string }
  | { kind: "pending" }
  | { kind: "success" };

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password || !confirm) {
      setStatus({ kind: "error", message: "All fields required." });
      return;
    }
    if (password.length < 8) {
      setStatus({
        kind: "error",
        message: "Password must be at least 8 characters.",
      });
      return;
    }
    if (password !== confirm) {
      setStatus({ kind: "error", message: "Passwords do not match." });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.status === 404) {
        setStatus({ kind: "pending" });
        return;
      }

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setStatus({
          kind: "error",
          message: data.error || "Sign-up failed.",
        });
        return;
      }

      setStatus({ kind: "success" });
    } catch {
      setStatus({ kind: "pending" });
    }
  }

  const disabled = status.kind === "submitting";

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-text-muted transition-colors hover:text-gold"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Back to home
        </Link>

        <div className="rounded-[var(--radius-card)] border border-border-subtle bg-bg-card p-8 card-glow">
          <div className="mb-8 text-center">
            <h1 className="font-serif text-2xl font-bold sm:text-3xl">
              Create <span className="text-gold">account</span>
            </h1>
            <p className="mt-2 text-sm text-text-secondary">
              Join the LUGGO25 community
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-[var(--radius-button)] border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-[var(--radius-button)] border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                placeholder="At least 8 characters"
              />
            </div>

            <div>
              <label
                htmlFor="confirm"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-text-muted"
              >
                Confirm password
              </label>
              <input
                id="confirm"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-full rounded-[var(--radius-button)] border border-border-subtle bg-bg-secondary px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
                placeholder="Repeat password"
              />
            </div>

            {status.kind === "error" && (
              <div className="rounded-[var(--radius-button)] border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-sm text-red-300">
                {status.message}
              </div>
            )}
            {status.kind === "pending" && (
              <div className="rounded-[var(--radius-button)] border border-border-gold bg-gold-muted px-4 py-2.5 text-sm text-gold">
                Account system coming soon — auth integration still in
                progress.
              </div>
            )}
            {status.kind === "success" && (
              <div className="rounded-[var(--radius-button)] border border-green-500/40 bg-green-500/10 px-4 py-2.5 text-sm text-green-300">
                Account created.
              </div>
            )}

            <button
              type="submit"
              disabled={disabled}
              className="w-full rounded-[var(--radius-button)] bg-gradient-to-r from-gold-dark via-gold to-gold-dark px-6 py-3 text-sm font-bold uppercase tracking-wider text-bg-primary transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:hover:scale-100"
            >
              {disabled ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-text-secondary">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-gold transition-colors hover:text-gold-light"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
