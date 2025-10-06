/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // <-- look for Tailwind classes in all files inside src
  ],
  theme: {
    extend: {}, // <-- use this to add custom colors, spacing, fonts if needed
  },
  plugins: [], // <-- optional plugins (like forms, typography)
}