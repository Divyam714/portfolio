import type { Route } from "./+types/home";
import { ArrowDownRight, Award, Code2, Mail, Megaphone, Sparkles } from "lucide-react";
import { BentoCard } from "../components/BentoCard";
import { ThemeToggle } from "../components/ThemeToggle";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { MomentsSlider } from "../components/MomentsSlider";


export function meta({}: Route.MetaArgs) {
  const url = "https://divyamdev.vercel.app";
  const title = "Divyam | Web Developer & ML Enthusiast";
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
    <main className="bg-grid-pattern relative min-h-screen bg-zinc-50 px-4 pb-16 pt-6 text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-100 sm:px-6 lg:px-8">
      {/* Soft top ambient emerald glow (pure CSS gradient, zero performance hit) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(16,185,129,0.14),transparent)]"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Sticky Floating Pill Navbar */}
        <header className="sticky top-4 z-40 mb-8 flex items-center justify-between rounded-2xl border border-zinc-200/90 bg-white/90 px-4 py-2.5 shadow-sm shadow-zinc-900/5 dark:border-zinc-800/90 dark:bg-zinc-900/90">
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>~/divyam</span>
          </a>

          <nav className="hidden items-center gap-1 sm:flex">
            {[
              { label: "Work", href: "#work" },
              { label: "Moments", href: "#moments" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          {/* Hero Tile */}
          <BentoCard className="md:col-span-3">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="relative shrink-0">
                <img
                  src="/images/me.webp"
                  alt="Divyam"
                  width={112}
                  height={112}
                  fetchPriority="high"
                  className="h-24 w-24 rounded-2xl border border-zinc-200 object-cover ring-4 ring-emerald-500/10 dark:border-zinc-700 sm:h-28 sm:w-28"
                />
                <span
                  title="Available for collabs & internships"
                  className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-white dark:bg-zinc-900"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
              </div>

              <div className="flex-1">
                <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  IIITG Undergrad · GDG Core Member
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Hey, I&apos;m{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
                    Divyam.
                  </span>
                </h1>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  Website developer, Python ML explorer &amp; public speaker. I
                  ship fast web experiences for myself and college fests, model real-world
                  datasets using graph theory, and build high-reach tech communities.
                </p>

                {/* Primary Hero CTAs */}
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                  >
                    Explore Work
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-semibold text-zinc-800 transition-all hover:border-emerald-500/50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  >
                    <Mail className="h-3.5 w-3.5 text-emerald-500" />
                    Ping Me
                  </a>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Compact Impact Numbers Tile (Fills the card with real signal) */}
          <BentoCard title="By The Numbers" className="flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
              <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                <p className="font-mono text-2xl font-bold text-zinc-900 dark:text-white">
                  50+
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  LeetCode in C++
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/60">
                <p className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  4.5M+
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Top Reel · 25K Followers
                </p>
              </div>
            </div>
            <p className="mt-3 flex items-center justify-between font-mono text-[11px] text-zinc-500">
              <span>Bihar · India</span>
              <Code2 className="h-3.5 w-3.5 text-emerald-500" />
            </p>
          </BentoCard>

          {/* Leadership & Speaking Tile */}
          <BentoCard title="Leadership & Speaking" className="md:col-span-2">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">
                    Viksit Bharat Young Leaders Dialogue 2026
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Represented Bihar at Bharat Mandapam, New Delhi — presented
                    women-led development ideas to PM Shri Narendra Modi.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">
                    1st Runner-Up — Arena of Arguments 2026
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    College-wide debate championship.
                  </p>
                </div>
              </li>
            </ul>
          </BentoCard>

          {/* Community & Growth Tile */}
          <BentoCard title="Community & Growth" className="md:col-span-2">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                  <Megaphone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">
                    GDG Core Member (First-Year Select)
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    One of the only first-years selected to the Google Developer
                    Group core team; leading the official Instagram presence.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-pink-500/10 text-pink-500">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">code_masala · 25K+ Followers</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    Scaled an Instagram tech/content channel to millions in
                    engagement, with a top reel crossing 4.5M+ views.
                  </p>
                </div>
              </li>
            </ul>
          </BentoCard>

          {/* Infinite Tech Stack Marquee (Eliminates the Awkward Half-Empty Strip) */}
          <BentoCard title="Tech Stack" className="md:col-span-4">
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="animate-marquee gap-2.5">
                {[...SKILLS, ...SKILLS].map((skill, idx) => (
                  <span
                    key={`${skill}-${idx}`}
                    className="shrink-0 rounded-xl border border-zinc-200/90 bg-zinc-50 px-3.5 py-2 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Selected Work, Moments, Contact */}
          <ProjectsSection />
          <MomentsSlider />
          <ContactSection />
        </div>
      </div>
    </main>
  );
}