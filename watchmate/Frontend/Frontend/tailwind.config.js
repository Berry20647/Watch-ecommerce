/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#C9A227",
        secondary: "#8B7355",
        accent: "#2C3E50",
        gold: {
          DEFAULT: "#C9A227",
          light: "#E8D5A3",
          dark: "#9A7B1A",
        },
        dark: {
          900: "#FFFFFF",
          800: "#FAFAFA",
          700: "#F5F5F5",
          600: "#E5E5E5",
          500: "#D4D4D4",
        },
        light: {
          100: "#1F2937",
          200: "#374151",
          300: "#6B7280",
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "2rem",
          lg: "4rem",
          xl: "5rem",
          "2xl": "6rem",
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(201, 162, 39, 0.2)' },
          '100%': { boxShadow: '0 0 15px rgba(201, 162, 39, 0.4)' },
        },
      },
    },
  },
  plugins: [],
};
