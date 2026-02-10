
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        egNavy: "#1F2A44",
        egBlue: "#1E8FE6",
        egGrey: "#E7EEF6",
        egDark: "#0B1220"
      }
    }
  },
  plugins: []
};

export default config;
