/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: { extend: { colors: { primary: { DEFAULT: '#059669', dark: '#047857' } } } },
  plugins: [],
};
