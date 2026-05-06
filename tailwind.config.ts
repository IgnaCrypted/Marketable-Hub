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
        ink: "#081312",
        panel: "#10201f",
        panelAlt: "#0d1a19",
        line: "#1f3935",
        mint: "#7af0c2",
        lime: "#3ddc97",
        sand: "#e8cf7a",
        coral: "#f28b82",
        sky: "#7dd3fc"
      },
      fontFamily: {
        sans: [
          "Barlow",
          "ui-sans-serif",
          "system-ui",
          "sans-serif"
        ],
        condensed: [
          "\"Barlow Condensed\"",
          "ui-sans-serif",
          "sans-serif"
        ],
        mono: [
          "\"Space Mono\"",
          "ui-monospace",
          "monospace"
        ]
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(122, 240, 194, 0.16), 0 18px 60px rgba(8, 19, 18, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
