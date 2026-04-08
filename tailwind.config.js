/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0f0e0c',
        paper: '#f5f2ed',
        warm: '#f0ebe2',
        line: 'rgba(15, 14, 12, 0.12)',
        'line-strong': 'rgba(15, 14, 12, 0.22)',
        accent: '#c8461e',
        'accent-pale': '#f5ede8',
        green: '#2a6644',
        'green-pale': '#e8f0eb',
        muted: 'rgba(15, 14, 12, 0.45)',
      },
      fontFamily: {
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['DM Mono', 'monospace'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
