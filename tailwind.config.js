/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bv-blue': {
          100: '#E6E6FF',
          300: '#8080FF',
          400: '#4D4FFF',
          500: '#3333FF',
        },
        success: '#10B981',
        error: '#EF4444',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'xp': '0 2px 8px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        'xp-hover': '0 4px 12px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
        'xp-inset': 'inset 0 2px 4px rgba(0, 0, 0, 0.1)',
      },
      borderRadius: {
        'xp': '4px',
      },
    },
  },
  plugins: [],
}

