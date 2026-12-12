/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    borderRadius: {
      none: "0",
      xs: "var(--radius-xs)",
      sm: "var(--radius-sm)",
      DEFAULT: "var(--radius-md)",
      md: "var(--radius-md)",
      lg: "var(--radius-lg)",
      xl: "var(--radius-xl)",
      "2xl": "var(--radius-2xl)",
      "3xl": "var(--radius-3xl)",
      full: "9999px",
    },
    extend: {
      colors: {
        oat: "#F4F1E8",
        ivory: "#FFFDF8",
        navy: "#183B52",
        powder: "#D8E4E8",
        ink: "#25292C",
        gold: "#C6A15B",
        mist: "#EEF2F4",
        sky: "#C8D9EA",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 12px 32px rgba(28, 28, 30, 0.08)",
        ios: "0 8px 24px rgba(28, 28, 30, 0.10), 0 1px 3px rgba(28, 28, 30, 0.05)",
      },
    },
  },
  plugins: [],
};
