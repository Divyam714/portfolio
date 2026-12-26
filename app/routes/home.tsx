import type { Route } from "./+types/home";
import { BentoCard } from "../components/BentoCard";
import { ThemeToggle } from "../components/ThemeToggle";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Divyam | Frontend Developer" },
    {
      name: "description",
      content: "Frontend developer portfolio — React, TypeScript, and fast web experiences.",
    },
  ];
}

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Top bar */}
        <header className="mb-6 flex items-center justify-between">
          <span className="font-mono text-sm font-semibold tracking-tight text-zinc-600 dark:text-zinc-400">
            ~/portfolio
          </span>
          <ThemeToggle />
        </header>

        {/* Responsive Bento Grid: 1 col on mobile, 4 cols on desktop */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {/* Hero / Bio Tile (Spans 3 columns on desktop) */}
          <BentoCard className="md:col-span-3">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Open to Data Analytics/ Data Science/ ML/ FrontEnd / SWE Roles
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Hey, I&apos;m Divyam.
            </h1>
            <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
              IIIT Guwahati undergrad obsessed with crafting fast, accessible, and clean
              frontend interfaces with React Javascript and TypeScript.
            </p>
          </BentoCard>

          {/* Quick Stats / Location Tile */}
          <BentoCard title="Snapshot" className="flex flex-col justify-between">
            <div>
              <p className="text-2xl font-bold">IIIT</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                B.Tech Student
              </p>
            </div>
            <p className="mt-4 font-mono text-xs text-zinc-500">India · IST</p>
          </BentoCard>

          {/* Tech Stack Tile */}
          <BentoCard title="Core Stack" className="md:col-span-2">
            <div className="flex flex-wrap gap-2">
              {["React", "Machine Larning", "Tailwind CSS", "JavaScript", "Git", "Python", "C++", "DSA", "Data Analytics", "Mathematical Modelling", "Neon-Tech", "PostreSQL"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </BentoCard>

          {/* Featured Projects Placeholder */}
          <BentoCard title="Featured Work" className="md:col-span-2">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Next up: we&apos;ll create a typed projects data file, filterable
              cards, and dynamic project detail routes.
            </p>
          </BentoCard>
        </div>
      </div>
    </main>
  );
}