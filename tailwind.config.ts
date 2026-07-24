import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0C",
        charcoal: "#1D1D1F",
        graphite: "#3A3A3D",
        steel: "#86868B",
        line: "#D2D2D7",
        haze: "#F5F5F7",
        paper: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        body: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      maxWidth: {
        shell: "1280px",
      },
      boxShadow: {
        soft: "0 2px 24px rgba(0,0,0,0.06)",
        card: "0 20px 40px -12px rgba(0,0,0,0.12)",
        lift: "0 30px 60px -15px rgba(0,0,0,0.22)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
