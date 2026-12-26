import type { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  title?: string;
  className?: string;
}
//?: Matlab ki ye optional hai, ho ya  na ho dosen't matter

export function BentoCard({ children, title, className = "" }: BentoCardProps) {
  return (
    <section
      className={`rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-200 dark:border-zinc-800 dark:bg-zinc-900/70 ${className}`}
    >
      {title && (
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}