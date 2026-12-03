import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#090A0C",
          secondary: "#17191C",
          card: "#1D2024",
          "card-hover": "#252830",
        },
        gold: {
          DEFAULT: "#C5A46D",
          light: "#D4B88A",
          dark: "#A88B55",
        },
        text: {
          primary: "#F5F1E9",
          secondary: "#B5B1A9",
          dim: "#7A7872",
        },
        border: {
          subtle: "rgba(197, 164, 109, 0.12)",
          gold: "rgba(197, 164, 109, 0.3)",
        },
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
