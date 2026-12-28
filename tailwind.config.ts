import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14251F",
        forest: "#174B3A",
        mint: "#EAF4EE",
        gold: "#E9B95B",
        paper: "#F7F8F5"
      },
      boxShadow: {
        soft: "0 12px 35px rgba(20, 37, 31, 0.07)"
      }
    }
  },
  plugins: []
};

export default config;
