/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#22d3ee',
          pink: '#f43f5e',
          violet: '#a855f7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Chakra Petch"', '"Space Grotesk"', 'sans-serif'],
        tech: ['"Space Grotesk"', 'monospace'],
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        borderSpin: 'borderSpin 6s ease infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        borderSpin: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
};
