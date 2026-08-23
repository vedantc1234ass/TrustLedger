/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gov: {
          navy: '#1b365d',    // Deep navy for government styling
          blue: '#1d4ed8',    // Blue-700
          emerald: '#15803d', // Green-700 for Verified
          orange: '#ea580c',  // Orange-600 for Under Review
          red: '#b91c1c',     // Red-700 for Alerts
          slate: '#475569',   // Slate-600
        }
      }
    },
  },
  plugins: [],
}
