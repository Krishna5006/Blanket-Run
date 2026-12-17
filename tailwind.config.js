/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Game-style color palette
        primary: {
          DEFAULT: '#FF6B35',
          dark: '#E55A28',
          light: '#FF8C5F',
        },
        secondary: {
          DEFAULT: '#004E89',
          dark: '#003A66',
          light: '#1A6BA8',
        },
        accent: {
          DEFAULT: '#F7B801',
          dark: '#D99F01',
          light: '#F9C733',
        },
        success: {
          DEFAULT: '#06D6A0',
          dark: '#05B885',
          light: '#38DEB3',
        },
        danger: {
          DEFAULT: '#EF476F',
          dark: '#D63A5E',
          light: '#F26A8C',
        },
        warning: {
          DEFAULT: '#FFB627',
          dark: '#E5A322',
          light: '#FFC750',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          light: '#16213E',
          lighter: '#0F3460',
        },
        light: {
          DEFAULT: '#F8F9FA',
          dark: '#E9ECEF',
        },
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'game': '0 4px 0 0 rgba(0, 0, 0, 0.3)',
        'game-hover': '0 6px 0 0 rgba(0, 0, 0, 0.3)',
        'game-active': '0 2px 0 0 rgba(0, 0, 0, 0.3)',
      },
    },
  },
  plugins: [],
}
