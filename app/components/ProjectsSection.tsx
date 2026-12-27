import { useState, type MouseEvent } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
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
    <BentoCard title="Selected Projects" className="md:col-span-4">
      {/* Filter Pills */}
      <div className="mb-5 flex flex-wrap gap-2">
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

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {project.title}
                </h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
              </div>
              <p className="mt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {project.role}
              </p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                {project.summary}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </BentoCard>
  );
}