import { ArrowUpRight } from "lucide-react";

interface GithubButtonProps {
  href: string;
  label?: string;
}

export function GithubButton({
  href,
  label = "View Repository",
}: GithubButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md hover:shadow-emerald-500/10 active:translate-y-0 active:scale-[0.98] dark:border-zinc-700/80 dark:bg-zinc-950 dark:hover:border-emerald-400/60"
    >
      {/* Inline GitHub Mark with subtle micro-tilt */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-zinc-300 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:text-white"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.79 1.07.79 2.15v3.19c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>

      <span>{label}</span>

      {/* Dual-Arrow Diagonal Swap */}
      <span className="relative flex h-4 w-4 overflow-hidden">
        <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-300 ease-out group-hover:-translate-y-4 group-hover:translate-x-4" />
        <ArrowUpRight className="absolute inset-0 h-4 w-4 shrink-0 -translate-x-4 translate-y-4 text-emerald-400 transition-transform duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </a>
  );
}