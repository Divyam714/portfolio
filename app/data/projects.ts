export type ProjectCategory = "web" | "ml";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  role: string;
  image: string;
  gradient: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
}
// {
//     slug: "yuvaan-fest-website",
//     title: "Yuvaan Fest Platform",
//     // ...keep your existing fields
//     githubUrl: "https://github.com/divyam714/yuvaan-repo",
//     liveUrl: "https://yuvaan-site-link.com", // optional
//   },
export const PROJECTS: Project[] = [
  {
    slug: "yuvaan-fest-website",
    title: "Yuvaan Fest Platform",
    tagline: "High-traffic flagship fest site built for smooth mobile browsing.",
    category: "web",
    role: "Core Tech Team",
    image: "/images/projects/yuvaan.webp",
    gradient: "from-emerald-500/25 via-teal-500/10 to-zinc-900",
    summary:
      "Built the official high-traffic web platform for Yuvaan as part of the core tech team, focusing on responsive UI and smooth cross-device performance.",
    highlights: [
      "Collaborated with the core Yuvaan tech team to ship production frontend modules.",
      "Optimized layouts and assets for fast mobile load times during peak fest traffic.",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "Git"],
    githubUrl: "https://github.com/TechnicalBoard-IIITG/yuvaan_2k27",
    liveUrl: "https://www.yuvaan.org.in", // optional
  },
  {
    slug: "inizio-ie-cell",
    title: "INIZIO — I&E Cell Fest",
    tagline: "Official web experience for the college entrepreneurship fest.",
    category: "web",
    role: "Frontend Dev",
    image: "/images/projects/inizio.webp",
    gradient: "from-indigo-500/25 via-violet-500/10 to-zinc-900",
    summary:
      "Developed the web experience for INIZIO, the college Innovation & Entrepreneurship Cell's flagship fest.",
    highlights: [
      "Built event showcases, registration flows, and responsive landing sections.",
      "Maintained clean component structure for rapid pre-event content updates.",
    ],
    tech: ["React", "JavaScript", "CSS", "HTML"],
  },
  {
    slug: "airport-passenger-ml",
    title: "25K Airport Passenger ML",
    tagline: "Linear Regression predictions & statistical plots on 25,000 records.",
    category: "ml",
    role: "ML & Data",
    image: "/images/projects/airport-ml.webp",
    gradient: "from-amber-500/25 via-orange-500/10 to-zinc-900",
    summary:
      "Analyzed and modeled a 25,000-row airport passenger dataset using Linear Regression and custom statistical visualizations.",
    highlights: [
      "Trained Linear Regression models to study patterns and predict passenger trends.",
      "Built custom plotting scripts for PDFs, log10 transforms, noise functions, and rolling averages.",
    ],
    tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    githubUrl: "https://github.com/Divyam714/airport-passenger-eda",
  },
  {
    slug: "js-web-photo-editor",
    title: "Browser JS Photo Editor",
    tagline: "Zero-backend canvas photo editor running natively in the browser.",
    category: "web",
    role: "Creator",
    image: "/images/projects/photo-editor.webp",
    gradient: "from-pink-500/25 via-rose-500/10 to-zinc-900",
    summary:
      "Lightweight client-side photo editor built with vanilla JavaScript for instant image adjustments directly in the browser.",
    highlights: [
      "Zero-backend image processing running smoothly on desktop and mobile browsers.",
      "Real-time filter controls and instant export workflow.",
    ],
    tech: ["JavaScript", "HTML5 Canvas", "CSS"],
    githubUrl: "https://github.com/CodeMasala5k/PhotoEditor",
  },
];