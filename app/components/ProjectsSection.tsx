import { useState, type MouseEvent } from "react";
import { Link } from "react-router";
import { ArrowUpRight, ImageIcon } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "../data/projects";
import { BentoCard } from "./BentoCard";

type FilterCategory = "all" | ProjectCategory;

const FILTERS: { label: string; value: FilterCategory }[] = [
  { label: "All", value: "all" },
  { label: "Web Dev", value: "web" },
  { label: "ML & Data", value: "ml" },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleFilterClick = (
    event: MouseEvent<HTMLButtonElement>,
    category: FilterCategory
  ) => {
    event.preventDefault();
    setActiveFilter(category);
  };

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <BentoCard title="Selected Work" className="md:col-span-4" id="work">
      {/* Filter Pills */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={(e) => handleFilterClick(e, filter.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-zinc-500">
          {visibleProjects.length} projects
        </span>
      </div>

      {/* Visual Project Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {visibleProjects.map((project) => {
          const isBroken = failedImages[project.slug];

          return (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50/50 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg hover:shadow-emerald-500/5 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              {/* Top Image Window */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900">
                {!isBroken ? (
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [project.slug]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${project.gradient} p-4 text-center`}
                  >
                    <ImageIcon className="h-6 w-6 text-zinc-400" />
                    <span className="font-mono text-[11px] text-zinc-400">
                      Add {project.image}
                    </span>
                  </div>
                )}

                {/* Subtle bottom gradient + Floating Glass Role Badge */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-zinc-950/65 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-100 backdrop-blur-md">
                  {project.role}
                </span>
              </div>

              {/* Clean, Low-Text Body */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500" />
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {project.tagline}
                  </p>
                </div>

                {/* Max 3 Tech Pills + Overflow Count */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5">
                  {project.tech.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-zinc-200/70 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="font-mono text-[11px] text-zinc-500">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </BentoCard>
  );
}