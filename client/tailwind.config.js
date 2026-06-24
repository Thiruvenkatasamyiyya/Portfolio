/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        dev: {
          DEFAULT: '#0a0e17',
          surface: '#111827',
          card: '#1a2234',
          border: '#2a3548',
          hover: '#243044',
        },
        accent: {
          DEFAULT: '#06b6d4',
          light: '#22d3ee',
          dark: '#0891b2',
          glow: '#06b6d440',
        },
        neon: {
          green: '#22c55e',
          purple: '#a855f7',
          pink: '#ec4899',
        },
        slate: {
          text: '#94a3b8',
          muted: '#64748b',
          light: '#cbd5e1',
          white: '#f1f5f9',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'scan': 'scan 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px #06b6d420' },
          '50%': { boxShadow: '0 0 40px #06b6d440' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, #1a2234 1px, transparent 1px), linear-gradient(to bottom, #1a2234 1px, transparent 1px)',
        'dot-pattern':
          'radial-gradient(circle, #2a3548 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
        dots: '24px 24px',
      },
    },
  },
  plugins: [],
};
