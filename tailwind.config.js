/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Blanket Run exact colors
        'br-blue': '#BFE0F7',  // Light sky blue background
        'br-navy': '#1a2332',
        'br-orange': '#ff9f4a',
        'br-green': '#2d7a4f',
        'br-red': '#d64545',
        'br-yellow': '#f4e5a1',
        'br-cream': '#ede8dd',
        'br-royal': '#2850c7',
      },
      fontFamily: {
        pixel: ['Silkscreen', 'monospace'],
        display: ['Archivo Black', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
