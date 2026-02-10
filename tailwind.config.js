/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    fontFamily: {
      sans: ['Space Mono', 'monospace'],
      mono: ['VT323', 'monospace'],
    },
    extend: {
      fontFamily: {
        'space-mono': ['Space Mono', 'monospace'],
        'orbitron': ['Orbitron', 'sans-serif'],
        'vt323': ['VT323', 'monospace'],
      },
    },
  },
  plugins: [],
};
