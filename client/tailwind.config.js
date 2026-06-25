export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          600: "#6D28D9",
          500: "#7C3AED"
        },
        accent: {
          pink: "#EC4899",
          blue: "#3B82F6"
        }
      },
      boxShadow: {
        glow: "0 24px 80px rgba(124, 58, 237, 0.28)"
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 2.6s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      }
    }
  },
  plugins: []
};
