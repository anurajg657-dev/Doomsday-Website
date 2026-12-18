/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050706',
        doom: '#102319',
        energy: '#20a653',
        glow: '#36dc7c',
        silver: '#b8c9bd',
        line: '#183b27',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
        serif: ['Cinzel', 'serif'],
      },
      boxShadow: {
        glow: '0 0 12px #36dc7c',
        'glow-lg': '0 0 30px #20a653',
      },
      keyframes: {
        load: { to: { width: '100%' } },
      },
      animation: {
        load: 'load 1.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};
