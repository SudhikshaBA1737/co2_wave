import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        monitor: {
          bg: "#050607",
          panel: "#101414",
          line: "#f2d45c",
          muted: "#7d8b8b",
          grid: "#20302d"
        }
      }
    }
  },
  plugins: []
} satisfies Config;

