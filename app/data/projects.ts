export type ProjectCategory = "web" | "ml";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string; // ? matlab optional hai, jab time milega to i'll update it sabme ek githubUrl: daal ke url daal dena
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "yuvaan-fest-website",
    title: "Yuvaan — College Fest Website",
    category: "web",
    role: "Core Tech Team Member",
    summary:
      "Built the official high-traffic web platform for Yuvaan as part of the core tech team, focusing on responsive UI and smooth cross-device performance.",
    highlights: [
      "Collaborated with the core Yuvaan tech team to ship production frontend modules.",
      "Optimized layouts and assets for fast mobile load times during peak fest traffic.",
    ],
    tech: ["React", "JavaScript", "Tailwind CSS", "Git"],
  },
  {
    slug: "inizio-ie-cell",
    title: "INIZIO — I&E Cell Flagship Fest",
    category: "web",
    role: "Frontend Developer",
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
    title: "25K Airport Passenger Analysis & Linear Regression",
    category: "ml",
    role: "ML & Data Analysis",
    summary:
      "Analyzed and modeled a 25,000-row airport passenger dataset using Linear Regression and custom statistical visualizations.",
    highlights: [
      "Trained Linear Regression models to study patterns and predict passenger trends.",
      "Built custom plotting scripts for PDFs, log10 transforms, noise functions, and rolling averages.",
    ],
    tech: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
  },
  {
    slug: "js-web-photo-editor",
    title: "Browser-Based JS Photo Editor",
    category: "web",
    role: "Creator",
    summary:
      "Lightweight client-side photo editor built with vanilla JavaScript for instant image adjustments directly in the browser.",
    highlights: [
      "Zero-backend image processing running smoothly on desktop and mobile browsers.",
      "Real-time filter controls and instant export workflow.",
    ],
    tech: ["JavaScript", "HTML5 Canvas", "CSS"],
  },
];