/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/ui/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        figma: {
          blue: '#18A0FB',
          purple: '#7C3AED',
          green: '#10B981',
          red: '#EF4444',
          yellow: '#F59E0B',
        }
      }
    },
  },
  plugins: [],
}
