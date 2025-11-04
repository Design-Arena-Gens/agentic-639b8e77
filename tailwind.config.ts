import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        luks: {
          50: "#fcfff5",
          100: "#f7ffcc",
          200: "#efff99",
          300: "#e0ff66",
          400: "#c6f53b",
          500: "#9dd719",
          600: "#77ad0f",
          700: "#5a830f",
          800: "#3e5a0f",
          900: "#23340a"
        },
        croody: "#5C6BF7"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at 20% 20%, rgba(92,107,247,0.35), transparent 55%), radial-gradient(circle at 80% 30%, rgba(157,215,25,0.2), transparent 45%)"
      },
      fontFamily: {
        display: ["'SF Pro Rounded'", "'Inter'", "system-ui", "sans-serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
