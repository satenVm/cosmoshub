/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['var(--font-orbitron)', 'monospace'],
        mono: ['var(--font-space-mono)', 'monospace'],
      },
      colors: {
        cosmos: {
          dark: '#020510',
          dark2: '#060B1A',
          dark3: '#0A1128',
          cyan: '#00CFFF',
          gold: '#FFD700',
          purple: '#7B2FBE',
          muted: '#7A8BA8',
        },
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'ticker': 'ticker 40s linear infinite',
        'orbit': 'orbit 8s linear infinite',
        'orbit-slow': 'orbitSlow 14s linear infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        ticker: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(140px) rotate(0deg)' },
          to: { transform: 'rotate(360deg) translateX(140px) rotate(-360deg)' },
        },
        orbitSlow: {
          from: { transform: 'rotate(0deg) translateX(200px) rotate(0deg)' },
          to: { transform: 'rotate(360deg) translateX(200px) rotate(-360deg)' },
        },
        twinkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(0.5)' },
        },
      },
    },
  },
  plugins: [],
};
