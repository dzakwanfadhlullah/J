/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 24px 80px rgba(32, 45, 72, .14), 0 2px 5px rgba(32, 45, 72, .05)',
        'panel-dark': '0 26px 80px rgba(0, 0, 0, .34), 0 2px 4px rgba(255,255,255,.05) inset',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        'pulse-soft': {
          '0%, 100%': { opacity: '.4', transform: 'scale(.96)' },
          '50%': { opacity: '.9', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
