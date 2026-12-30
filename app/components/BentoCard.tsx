import type { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  title?: string;
  id?: string;
  className?: string;
}

export function BentoCard({
  children,
  title,
  id,
  className = "",
}: BentoCardProps) {
  return (
    <section
      id={id}
      className={`group/card relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/90 p-6 shadow-sm shadow-zinc-900/[0.04] transition-all duration-300 hover:border-zinc-300 hover:shadow-md hover:shadow-zinc-900/[0.06] dark:border-zinc-800/90 dark:bg-zinc-900/75 dark:shadow-none dark:hover:border-zinc-700 ${className}`}
    >
      {/* Subtle 1px top highlight line for depth */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100" />

      {title && (
        <div className="mb-4 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
            {title}
          </h2>
        </div>
      )}
      {children}
    </section>
  );
}