// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Path to your React files
  ],
  theme: {
    extend: {
      colors: {
        blue: {
          500: "#1D4ED8", // Tailwind's default blue
        },
        gray: {
          100: "#F7FAFC",
          300: "#E2E8F0",
          500: "#A0AEC0",
        },
        yellow: {
          300: "#FBBF24",
        },
        green: {
          500: "#10B981",
        },
      },
      spacing: {
        2.5: "10px", // Custom size for buttons (for icons)
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      keyframes: {
        pop: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.5)', opacity: '0.7' },
          '100%': { transform: 'scale(0.5)', opacity: '0' },
        },
        confetti: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(50px, -50px) scale(0.5)', opacity: '0' },
        },
      },
      animation: {
        pop: 'pop 0.5s ease-out forwards',
        confetti: 'confetti 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
