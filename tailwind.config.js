module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#EFFAFB", 100: "#D7F2F4", 200: "#AFE4E8", 300: "#7FD1D7", 400: "#4DBAC3",
          500: "#2AA3AE", 600: "#1F8A95", 700: "#1A6F78", 800: "#195A62", 900: "#174A51",
        },
        accent: {
          50: "#F2F5FE", 100: "#E2E9FC", 200: "#C8D5F9", 300: "#A1B8F3", 400: "#7A97EA",
          500: "#5D7BDE", 600: "#4B62CF", 700: "#3F50B3",
        },
        ink: { DEFAULT: "#0F1E24", 800: "#14262D", 700: "#1C333B" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,30,36,.04), 0 10px 30px -14px rgba(15,30,36,.14)",
        lift: "0 2px 4px rgba(15,30,36,.04), 0 22px 40px -18px rgba(31,138,149,.4)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: 0, transform: "translateY(12px)" }, "100%": { opacity: 1, transform: "none" } },
        ring: { "0%": { strokeDashoffset: "var(--ring-full)" } },
        drift: { "100%": { transform: "translate(30px, 20px) scale(1.1)" } },
      },
      animation: {
        "fade-up": "fade-up .55s cubic-bezier(.2,.7,.2,1) both",
        ring: "ring 1.4s cubic-bezier(.2,.7,.2,1) both",
        drift: "drift 16s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
