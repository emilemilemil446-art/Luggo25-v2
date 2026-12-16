interface WinnerDisplayProps {
  username: string;
  prize: string;
  drawnAt?: string;
  className?: string;
}

export function WinnerDisplay({ username, prize, drawnAt, className = "" }: WinnerDisplayProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-gold/30 bg-gradient-to-br from-gold/10 via-bg-card to-bg-card p-6 ${className}`}
    >
      {/* Background glow */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-gold/5 blur-2xl" />

      <div className="relative flex flex-col items-center gap-3 text-center">
        {/* Trophy icon */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/15">
          <svg className="h-6 w-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52A6.003 6.003 0 0016.27 9.728M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-2.77.896m5.25-6.624V2.721" />
          </svg>
        </div>

        <p className="text-xs font-semibold uppercase tracking-widest text-gold/70">
          Winner
        </p>

        <p className="text-lg font-bold text-text-primary">
          {username}
        </p>

        <p className="text-sm text-text-secondary">
          Won <span className="font-semibold text-gold">{prize}</span>
        </p>

        {drawnAt && (
          <p className="text-xs text-text-dim">
            Drawn {new Date(drawnAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        )}
      </div>
    </div>
  );
}
