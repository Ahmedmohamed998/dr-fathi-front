/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef1f6',
          100: '#d5dbe8',
          200: '#adb8d1',
          300: '#8494b9',
          400: '#5c71a2',
          500: '#3a528a',
          600: '#2a3f6e',
          700: '#1c3d7a',
          800: '#132d5e',
          900: '#0a1e3d',
          950: '#0a1128',
        },
        gold: {
          300: '#e0cc6d',
          400: '#d4b94e',
          500: '#c9a840',
          600: '#b08e2a',
          700: '#8a6f1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(45deg)' },
          '50%': { transform: 'translateY(-20px) rotate(45deg)' },
        },
      },
    },
  },
  plugins: [],
};
