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
        cream: {
          vanilla: "#FDFBF7",
          warm: "#FAF6EF",
        },
        brown: {
          ganache: "#3E2723",
          mocha: "#6D4C41",
        },
        bakery: {
          gold: "#D4AF37",
          yellow: "#FFD54F", // Duck Yellow
          caramel: "#C8860A",
          toffee: "#A0690A",
        },
        veg: {
          green: "#4CAF50",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
