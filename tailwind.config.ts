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
        navy: "#0B1D3A",
        gold: "#B8923F",
        "gold-light": "#D4AF5E",
        slate: "#3D4F5F",
        cream: "#F9F7F3",
        charcoal: "#1A1A2E",
      },
      fontFamily: {
        heading: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["44px", { lineHeight: "1.1", fontWeight: "600" }],
        "display-mobile": ["32px", { lineHeight: "1.15", fontWeight: "600" }],
        h2: ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "h2-mobile": ["24px", { lineHeight: "1.25", fontWeight: "600" }],
        h3: ["24px", { lineHeight: "1.25", fontWeight: "600" }],
        "h3-mobile": ["20px", { lineHeight: "1.3", fontWeight: "600" }],
        eyebrow: ["11px", { lineHeight: "1.5", fontWeight: "500", letterSpacing: "0.15em" }],
        body: ["15px", { lineHeight: "1.7", fontWeight: "400" }],
        "body-lg": ["17px", { lineHeight: "1.7", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "1.6", fontWeight: "400" }],
      },
    },
  },
  plugins: [],
};
export default config;
