import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: "#FAF8F5",
        sand: "#F2EDE4",
        "sand-dark": "#E5DDD0",
        ink: "#18181B",
        "ink-muted": "#52525B",
        teal: {
          DEFAULT: "#0F4C5C",
          dark: "#0A3642",
          light: "#E6F0F2",
        },
        terracotta: {
          DEFAULT: "#C85A32",
          dark: "#A64622",
          light: "#F9ECE7",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "var(--font-kannada)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
