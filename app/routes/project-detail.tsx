import { Link } from "react-router";
import { ArrowLeft, ExternalLink, Code2 } from "lucide-react";
import type { Route } from "./+types/project-detail";
import { PROJECTS } from "../data/projects";
import { BentoCard } from "../components/BentoCard";
import { GithubButton } from "../components/GithubButton";


export function meta({ params }: Route.MetaArgs) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  return [
    { title: project ? `${project.title} | Divyam` : "Project Not Found" },
    { name: "description", content: project?.summary ?? "Project case study." },
  ];
}

export default function ProjectDetail({ params }: Route.ComponentProps) {
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) {
    return (
      <main className="min-h-screen bg-zinc-50 px-4 py-16 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <div className="mx-auto max-w-2xl">
          <p className="text-lg font-semibold">Project not found.</p>
          <Link to="/" className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-500">
            <ArrowLeft className="h-4 w-4" /> Back to portfolio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <BentoCard>
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {project.role}
          </p>
          <img src={project.image} alt={project.title} className="mb-6 aspect-[16/9] w-full rounded-xl border border-zinc-200 object-cover dark:border-zinc-800" />
          <h1 className="mt-2 text-3xl font-bold tracking-tight">{project.title}</h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">{project.summary}</p>

          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Key Highlights
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg bg-zinc-100 px-3 py-1 font-mono text-xs dark:bg-zinc-800"
              >
                {t}
              </span>
            ))}
          </div>

          {(project.githubUrl || project.liveUrl) && (
  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
    {project.githubUrl && <GithubButton href={project.githubUrl} />}

    {project.liveUrl && (
        <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500/20 active:scale-[0.98] dark:text-emerald-300"
        >
        <span>Live Demo</span>
          <ExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            )}
        </div>
        )}
        </BentoCard>
      </div>
    </main>
  );
}