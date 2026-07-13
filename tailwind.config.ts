import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: "#5B2A86",
        ink: "#1A1225",
        collar: "#B23A2E",
        gold: "#D4AF37",
        lavender: "#F4F0FA",
      },
      fontFamily: {
        heading: ["var(--font-bitter)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 4px 14px rgba(26, 18, 37, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
