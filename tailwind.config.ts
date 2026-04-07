import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        amber:  { DEFAULT: "#F59E0B", dark: "#B45309", light: "#FCD34D" },
        teal:   { DEFAULT: "#14B8A6", dark: "#0F766E", light: "#5EEAD4" },
        coral:  { DEFAULT: "#F43F5E", dark: "#BE123C", light: "#FB7185" },
        lime:   { DEFAULT: "#84CC16", dark: "#4D7C0F", light: "#BEF264" },
        ink:    { DEFAULT: "#0D0D14", card: "#13131F", surface: "#1A1A2E" },
        cream:  "#FFF8F0",
      },
      fontFamily: {
        display: ["var(--font-syne)",      "sans-serif"],
        body:    ["var(--font-plus-jakarta)", "sans-serif"],
        mono:    ["var(--font-fira-mono)", "monospace"],
      },
      animation: {
        "float":        "float 7s ease-in-out infinite",
        "float2":       "float 7s ease-in-out 2.5s infinite",
        "glow-amber":   "glowAmber 2.5s ease-in-out infinite",
        "gradient":     "gradShift 8s ease infinite",
        "blink":        "blink 1s step-end infinite",
        "spin-slow":    "spin 10s linear infinite",
        "marquee":      "marquee 18s linear infinite",
      },
      keyframes: {
        float:      { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-18px)" } },
        glowAmber:  { "0%,100%": { boxShadow: "0 0 20px #F59E0B55" }, "50%": { boxShadow: "0 0 50px #F59E0BAA, 0 0 90px #F43F5E44" } },
        gradShift:  { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
        blink:      { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        marquee:    { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
    },
  },
  plugins: [],
};
export default config;
