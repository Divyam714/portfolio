import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  prerender: true,
} satisfies Config;
//as we need a zero backend site we dont need ssr to be true
