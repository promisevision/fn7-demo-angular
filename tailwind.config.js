/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "../react-scout/src/**/*.{js,ts,jsx,tsx}"  // Include React components
  ],
  theme: {
    extend: {
      colors: {
        'fn7-primary': '#0066ff',
        'fn7-secondary': '#00c896',
        'fn7-dark': '#1a1a2e',
        'fn7-light': '#f8f9fa',
        'fn7-success': '#28a745',
        'fn7-warning': '#ffc107',
        'fn7-danger': '#dc3545'
      },
      fontFamily: {
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      }
    }
  },
  plugins: []
};
