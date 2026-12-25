import { clsx } from "clsx";

/// The ETS mark: a royal-blue hexagon holding a ringed dot over two upward
/// chevrons. Same drawing as src/app/icon.svg (traced from the brand logo
/// file). The gradient id is fixed (every copy defines the same gradient),
/// so the mark also renders in Server Components, where useId is not available.
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={clsx("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id="ets-mark-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a7ff9" />
          <stop offset="0.5" stopColor="#1a4ad6" />
          <stop offset="1" stopColor="#1035b0" />
        </linearGradient>
      </defs>
      <path fill="url(#ets-mark-gradient)" d="M50 0 93.54 25v50L50 100 6.46 75V25z" />
      <circle cx="50" cy="24.85" r="7.63" fill="#3b8aff" stroke="#fff" strokeWidth="3.12" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="9.66"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M27.18 60.8 50 43.4l22.82 17.4M27.18 79.34 50 61.94l22.82 17.4"
      />
    </svg>
  );
}

/// Mark + wordmark. `compact` drops the second line (used where space is tight).
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-9 w-9" />
      <span className="flex flex-col whitespace-nowrap leading-none">
        <span className="text-[0.95rem] font-semibold tracking-tight text-fg">Elite Tech Solutions</span>
        {!compact && (
          <span className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-faint">ETS · Technology company</span>
        )}
      </span>
    </span>
  );
}
