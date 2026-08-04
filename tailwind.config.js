/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "InterVariable",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        ink: {
          950: "#0a0a0b",
          900: "#111113",
          850: "#161618",
          800: "#1c1c1f",
          750: "#232327",
          700: "#2a2a2e",
          600: "#3a3a40",
          500: "#56565d",
          400: "#7a7a82",
          300: "#a1a1a8",
          200: "#c7c7cc",
          100: "#e6e6e9",
          50: "#f5f5f6",
        },
        brand: {
          50: "#eefcfb",
          100: "#d3f7f4",
          200: "#a9efea",
          300: "#72e2dd",
          400: "#3fccc6",
          500: "#1fb3ad",
          600: "#128f8a",
          700: "#11726f",
          800: "#125b59",
          900: "#134b49",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(0,0,0,0.12)",
        glow: "0 0 0 1px rgba(31,179,173,0.25), 0 8px 24px -8px rgba(31,179,173,0.35)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.2s ease-out",
        "scale-in": "scale-in 0.15s ease-out",
      },
    },
  },
  plugins: [],
};
