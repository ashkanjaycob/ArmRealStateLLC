import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        luxury: {
          gold: "#D4AF37",      // Classic Metallic Gold
          goldLight: "#F4EBD0", // Champagne Gold Light
          goldDark: "#9A7B4F",  // Rich Gold Accent
          charcoal: "#121212",  // Modern Luxury Charcoal
          stone: "#FDFBF7",     // Warm off-white
          navy: "#0A1128",      // Premium Deep Navy
          bronze: "#8C6239",    // Bronze
        }
      },
      fontFamily: {
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "var(--font-vazir)", "sans-serif"],
        vazir: ["var(--font-vazir)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
