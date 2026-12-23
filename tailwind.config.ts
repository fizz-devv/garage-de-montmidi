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
        steel: {
          DEFAULT: "#F1F3F5",
          light: "#F8F9FA",
          border: "#D8DEE3",
        },
        anthracite: {
          DEFAULT: "#181E24",
          soft: "#26303A",
          muted: "#4F5B66",
        },
        petrol: {
          DEFAULT: "#1B4958",
          dark: "#143743",
          soft: "#E4EDF0",
        },
        copper: {
          DEFAULT: "#B2632E",
          dark: "#8F4E23",
          soft: "#F5EAE2",
        },
      },
      fontFamily: {
        display: ["var(--font-barlow)", "system-ui", "sans-serif"],
        sans: ["var(--font-ibm-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
