import type { Route } from "./+types/home";
import { Award, Code2, Megaphone, Sparkles } from "lucide-react";
import { BentoCard } from "../components/BentoCard";
import { ThemeToggle } from "../components/ThemeToggle";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { MomentsSlider } from "../components/MomentsSlider";

export function meta({}: Route.MetaArgs) {
  const url = "https://divyamdev.vercel.app";
  const title = "Divyam | Frontend Developer & ML Enthusiast";
  const description =
    "IIIT undergrad building fast React/TypeScript web apps, Python ML models, and leading GDG community initiatives.";
  const image = `${url}/images/me.webp`;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

const SKILLS = [
  "React",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Python",
  "NumPy",
  "Pandas",
  "Matplotlib",
  "Scikit-learn",
  "C / C++",
  "Java",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-10 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex items-center justify-between">
          <span className="font-mono text-sm font-semibold tracking-tight text-zinc-600 dark:text-zinc-400">
            ~/divyam
          </span>
          <ThemeToggle />
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {/* Hero Tile */}
          <BentoCard className="md:col-span-3">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <img
              src="/images/me.webp" alt="Divyam" className="h-20 w-20 shrink-0 rounded-2xl border border-zinc-200 object-cover dark:border-zinc-700 sm:h-24 sm:w-24"/>
              <div>
                {/* keep your existing status badge, h1, and short intro here */}
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              IIIT Undergrad · GDG Core Member
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Hey, I&apos;m Divyam.
            </h1>
            <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
              Frontend developer, Python ML explorer, and public speaker. I build
              fast web experiences for college fests, model real-world datasets,
              and turn ideas into high-reach digital communities.
            </p>
            </div>
          </div>
          </BentoCard>

          {/* DSA & Code Stats Tile */}
          <BentoCard title="Problem Solving" className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-500">
                <Code2 className="h-5 w-5" />
                <span className="font-mono text-xs">C++ / DSA</span>
              </div>
              <p className="mt-3 text-3xl font-bold">50+</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                LeetCode problems solved in C++
              </p>
            </div>
            <p className="mt-4 font-mono text-xs text-zinc-500">Bihar · India</p>
          </BentoCard>

          {/* Leadership & Public Speaking Tile */}
          <BentoCard title="Leadership & Speaking" className="md:col-span-2">
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div>
                  <p className="font-medium">
                    Viksit Bharat Young Leaders Dialogue 2026
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Represented Bihar at Bharat Mandapam, New Delhi — presented
                    women-led development ideas to PM Shri Narendra Modi.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                <div>
                  <p className="font-medium">
                    1st Runner-Up — Arena of Arguments 2026
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    College-wide debate championship.
                  </p>
                </div>
              </li>
            </ul>
          </BentoCard>

          {/* Community & Growth Tile */}
          <BentoCard title="Community & Growth" className="md:col-span-2">
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Megaphone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <div>
                  <p className="font-medium">GDG Core Member (First-Year Select)</p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    One of the only first-years selected to the Google Developer
                    Group core team; leading the official Instagram presence.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-pink-500" />
                <div>
                  <p className="font-medium">code_masala · 25K+ Followers</p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    Scaled an Instagram tech/content channel to millions in
                    engagement, with a top reel crossing 4.5M+ views.
                  </p>
                </div>
              </li>
            </ul>
          </BentoCard>

          {/* Tech Stack Tile */}
          <BentoCard title="Tech Stack" className="md:col-span-4">
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-zinc-100 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </BentoCard>

          <ProjectsSection />
          <MomentsSlider/>
          <ContactSection />
        </div>
      </div>
    </main>
  );
}