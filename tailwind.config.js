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
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        muted: "var(--muted)",
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-soft": "var(--surface-soft)",
        border: "var(--border)",
        verified: "var(--verified)",
        "verified-soft": "var(--verified-soft)",
        partial: "var(--partial)",
        "partial-soft": "var(--partial-soft)",
        missing: "var(--missing)",
        "missing-soft": "var(--missing-soft)",
        accent: "var(--accent)",
        physics: "#0284c7",
        chemistry: "#059669",
        maths: "#7c3aed",
        biology: "#e11d48",
        cs: "#d97706",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "24px",
      },
      spacing: {
        "sidebar-w": "var(--sidebar-width)",
        "source-w": "var(--source-width)",
        "header-h": "var(--header-height)",
      },
      fontFamily: {
        heading: ["Outfit", "Inter", "sans-serif"],
        sans: ["Plus Jakarta Sans", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
