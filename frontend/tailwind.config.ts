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
        brand: {
          primary: "#123B5D",    // Deep Infrastructure Blue
          secondary: "#1D6A8D",  // Smart City Blue
          accent: "#2563EB",     // Action Blue
          dark: "#0C273E",
          light: "#E8F1F5",
        },
        infra: {
          success: "#22C55E",
          warning: "#F59E0B",
          error: "#EF4444",
          slate: "#0F172A",
          muted: "#64748B",
          subtle: "#94A3B8",
          bg: "#F8FAFC",
          card: "#FFFFFF",
          border: "#E2E8F0",
        },
      },
      borderRadius: {
        card: "18px",
        btn: "12px",
        input: "12px",
      },
      boxShadow: {
        enterprise: "0 4px 20px rgba(0, 0, 0, 0.06)",
        "enterprise-hover": "0 8px 30px rgba(0, 0, 0, 0.09)",
        "enterprise-sm": "0 2px 10px rgba(0, 0, 0, 0.04)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
