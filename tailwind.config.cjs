/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        linkedin: {
          blue: '#0A66C2',
          blueDark: '#004182',
          blueLight: '#E8F3FF',
          bg: '#F4F2EE',
          text: 'rgba(0, 0, 0, 0.90)',
          secondary: 'rgba(0, 0, 0, 0.60)',
          success: '#057642',
          successLight: '#E6F4ED',
          border: 'rgba(0, 0, 0, 0.08)',
          gold: '#C37D16',
          goldLight: '#FEF4E6',
        },
      },
      fontFamily: {
        ios: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
