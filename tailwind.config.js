module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F0FBF6", 100: "#D9F5E8", 200: "#B2EAD1", 300: "#82D9B4", 400: "#52C495",
          500: "#34AA7B", 600: "#278C65", 700: "#217054", 800: "#1D5944", 900: "#19493A",
        },
        accent: {
          50: "#F0F7FF", 100: "#DDEEFF", 200: "#BCDDFE", 300: "#8EC5FB", 400: "#62A9F1",
          500: "#4890E2", 600: "#3976C6", 700: "#3060A1",
        },
        ink: { DEFAULT: "#161A22", 800: "#14262D", 700: "#1C333B" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,26,34,.04), 0 10px 30px -14px rgba(22,26,34,.14)",
        lift: "0 2px 4px rgba(22,26,34,.04), 0 22px 40px -18px rgba(39,140,101,.4)",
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
