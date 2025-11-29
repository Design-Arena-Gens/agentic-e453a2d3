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
        acid: "#ccff00",
        forest: "#0a1a0a",
        ink: "#080808",
        fog: "rgba(255, 255, 255, 0.12)",
      },
      fontFamily: {
        display: ["var(--font-roslin)", "serif"],
        code: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        neon: "0 0 30px rgba(204, 255, 0, 0.25)",
        glow: "0 20px 60px rgba(0, 0, 0, 0.5)",
      },
      backdropBlur: {
        xs: "2px",
      },
      backgroundImage: {
        "grain-noise":
          "radial-gradient(circle at 20% 20%, rgba(204,255,0,0.08), transparent 60%), radial-gradient(circle at 80% 0%, rgba(204,255,0,0.06), transparent 55%)",
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
