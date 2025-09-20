module.exports = {
  purge: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: false,
  theme: {
    extend: {
      colors: {
        calmingBlue: '#A7C6ED',
        softGreen: '#B2E0B2',
        gentlePink: '#F4C2C2',
      },
      spacing: {
        '18': '4.5rem',
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};