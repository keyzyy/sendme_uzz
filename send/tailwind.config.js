/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1628',
          2: '#142240',
        },
        gold: {
          DEFAULT: '#C8A96E',
          2: '#E8C98A',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          2: '#EDE7D9',
        },
        rust: '#C0522A',
        sage: '#4A7C6F',
      },
      fontFamily: {
        display: ['Georgia', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
