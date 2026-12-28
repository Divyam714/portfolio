import { Link } from "react-router";
import { ArrowLeft, ExternalLink, Code2 } from "lucide-react";
import type { Route } from "./+types/project-detail";
import { PROJECTS } from "../data/projects";
import { BentoCard } from "../components/BentoCard";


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

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                  Live Site <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                    <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium dark:border-zinc-700"
                    >
                Source Code <Code2 className="h-4 w-4"/>
                </a>
            )}
            </div>
          )}
        </BentoCard>
      </div>
    </main>
  );
}