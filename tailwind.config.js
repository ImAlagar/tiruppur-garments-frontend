/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: { 
      colors: {
        "primary": "#ECE7F9",
        "secondary": "#2D3748",
        "accent": "#7C3AED",
        "dark-bg": "#111827",
        "dark-surface": "#1F2937",
      },
      fontFamily: {
        'instrument': ['"Instrument Sans"', 'sans-serif'],
        'italiana': ['"Italiana"', 'sans-serif'],
        'bai-jamjuree': ['"Bai Jamjuree"', 'sans-serif'],
      },
      animation: {
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-in',
        'scale-up': 'scaleUp 0.2s ease-out',
      },
      keyframes: {
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}