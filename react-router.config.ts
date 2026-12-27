import type { Config } from "@react-router/dev/config";
import { PROJECTS } from "./app/data/projects";

export default {
  ssr: false,
  prerender() {
    return ["/", ...PROJECTS.map((p) => `/projects/${p.slug}`)];
  },
} satisfies Config;