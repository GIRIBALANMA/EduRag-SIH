/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#080c43",
        "primary-container": "#1f2358",
        "on-primary": "#ffffff",
        "on-primary-container": "#878bc7",
        "amber-deep": "#C9832A",
        "secondary": "#835400",
        "secondary-container": "#feb64e",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#714800",
        "tertiary": "#0e112e",
        "tertiary-container": "#232644",
        "background": "#fbf9f3",
        "surface": "#fbf9f3",
        "surface-container": "#f0eee8",
        "surface-container-low": "#f5f3ed",
        "surface-container-high": "#eae8e2",
        "surface-container-highest": "#e4e2dd",
        "surface-container-lowest": "#ffffff",
        "surface-dim": "#dcdad4",
        "surface-bright": "#fbf9f3",
        "surface-high-contrast": "#FFFFFF",
        "ivory-dim": "#EDEAE0",
        "line-border": "#E4E1D6",
        "slate": "#5B5F73",
        "slate-light": "#9497A6",
        "on-surface": "#1b1c18",
        "on-surface-variant": "#46464f",
        "outline": "#777680",
        "outline-variant": "#c7c5d1",
        "error": "#ba1a1a",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "unit": "4px",
        "xs": "4px",
        "sm": "8px",
        "md": "12px",
        "lg": "16px",
        "xl": "24px",
        "rail-w": "288px",
        "sidebar-w": "96px"
      },
      fontFamily: {
        "fraunces": ["Fraunces", "serif"],
        "inter": ["Inter", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"],
        "display-lg": ["Fraunces", "serif"],
        "body-md": ["Inter", "sans-serif"],
        "meta-technical": ["JetBrains Mono", "monospace"]
      }
    }
  },
  plugins: [],
};
