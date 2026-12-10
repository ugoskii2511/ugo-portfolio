import { clsx } from "clsx";

/// The ETS mark: a royal-blue tile with a geometric "E" whose middle stroke
/// ends in a light-blue block. Same drawing as src/app/icon.svg. The
/// gradient id is fixed (every copy defines the same gradient), so the mark
/// also renders in Server Components, where useId is not available.
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={clsx("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="ets-mark-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a63f0" />
          <stop offset="1" stopColor="#1c3cb8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#ets-mark-gradient)" />
      <path fill="#fff" d="M18 16h28v6H24v7h14v6H24v7h22v6H18z" />
      <rect x="41" y="29" width="5" height="6" fill="#9fb6ff" />
    </svg>
  );
}

/// Mark + wordmark. `compact` drops the second line (used where space is tight).
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-8 w-8" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="text-[0.95rem] font-semibold tracking-tight text-fg">Elite Tech Solutions</span>
        {!compact && (
          <span className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-faint">ETS · Technology company</span>
        )}
      </span>
    </span>
  );
}
