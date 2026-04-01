/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#00ff99",
        secondary: "#ffd60a",
        danger: "#ff4d4d",
        dark: "#0a0a0a",
        darkSecondary: "#111111",
        card: "#161616",
        base: "#0a0a0a",
        section: "#111111",
        accent: "#ffd60a",
        textPrimary: "#ffffff",
        textSecondary: "#b3b3b3",
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(0,255,153,0.28), 0 0 24px rgba(0,255,153,0.12)",
        "neon-strong":
          "0 0 0 1px rgba(0,255,153,0.4), 0 0 32px rgba(0,255,153,0.2)",
        yellow: "0 0 0 1px rgba(255,214,10,0.28), 0 0 24px rgba(255,214,10,0.16)",
        danger: "0 0 0 1px rgba(255,77,77,0.3), 0 0 24px rgba(255,77,77,0.16)",
      },
      backgroundImage: {
        grid: `
          linear-gradient(rgba(0,255,153,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,153,0.08) 1px, transparent 1px)
        `,
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        body: ['"IBM Plex Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      animation: {
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        float: "float 7s ease-in-out infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": {
            boxShadow: "0 0 0 1px rgba(0,255,153,0.24), 0 0 18px rgba(0,255,153,0.08)",
          },
          "50%": {
            boxShadow: "0 0 0 1px rgba(0,255,153,0.45), 0 0 32px rgba(0,255,153,0.2)",
          },
        },
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
