/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void:    '#04080F',
        deep:    '#060B16',
        surface: '#0A1120',
        elevated:'#0F1829',
        panel:   '#131F33',
        navy: {
          950: '#020817',
          900: '#0a0f1e',
          800: '#0d1b2a',
          700: '#0f2744',
          600: '#133358',
        },
        gold: {
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
        blue: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        cyan: {
          400: '#22D3EE',
          500: '#06B6D4',
          600: '#0891B2',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        glass: {
          sm:  'rgba(255,255,255,0.04)',
          md:  'rgba(255,255,255,0.07)',
          lg:  'rgba(255,255,255,0.10)',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'void-gradient':   'linear-gradient(160deg, #04080F 0%, #060B16 50%, #04080F 100%)',
        'gold-gradient':   'linear-gradient(135deg, #F59E0B, #FBBF24)',
        'blue-gradient':   'linear-gradient(135deg, #3B82F6, #06B6D4)',
        'dark-glass':      'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
      },
      animation: {
        'float':          'float 7s ease-in-out infinite',
        'float-slow':     'float-slow 10s ease-in-out infinite',
        'spin-slow':      'spin-slow 12s linear infinite',
        'spin-reverse':   'spin-reverse 8s linear infinite',
        'pulse-slow':     'pulse 3s ease-in-out infinite',
        'pulse-glow':     'pulse-glow 2.5s ease-in-out infinite',
        'ambient-drift':  'ambient-drift 12s ease-in-out infinite',
        'data-stream':    'data-stream 6s linear infinite',
        'holo':           'holo-shift 4s linear infinite',
        'blink':          'blink 1.1s step-end infinite',
        'shine':          'shine-sweep 1.6s ease-in-out',
        'signal-wave':    'signal-wave 2s ease-out infinite',
        'radar-spin':     'spin-slow 18s linear infinite',
      },
      keyframes: {
        'float': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-20px)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(360deg)' },
        },
        'spin-reverse': {
          from: { transform: 'rotate(0deg)' },
          to:   { transform: 'rotate(-360deg)' },
        },
        'pulse-glow': {
          '0%,100%': { opacity: 0.4 },
          '50%':     { opacity: 1 },
        },
        'ambient-drift': {
          '0%,100%': { transform: 'translate(0px,0px) scale(1)' },
          '25%':     { transform: 'translate(30px,-20px) scale(1.05)' },
          '50%':     { transform: 'translate(-20px,15px) scale(0.96)' },
          '75%':     { transform: 'translate(15px,30px) scale(1.02)' },
        },
        'data-stream': {
          '0%':   { transform: 'translateY(-100%)', opacity: 0 },
          '10%':  { opacity: 0.6 },
          '90%':  { opacity: 0.6 },
          '100%': { transform: 'translateY(100%)', opacity: 0 },
        },
        'holo-shift': {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'blink': {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: 0 },
        },
        'shine-sweep': {
          '0%':   { transform: 'translateX(-100%) skewX(-12deg)' },
          '100%': { transform: 'translateX(250%) skewX(-12deg)' },
        },
        'signal-wave': {
          '0%':   { transform: 'scale(0.5)', opacity: 0.8 },
          '100%': { transform: 'scale(3)',   opacity: 0 },
        },
      },
      backdropBlur: {
        xs:  '2px',
        '3xl': '48px',
        '4xl': '64px',
      },
      boxShadow: {
        'glow-gold':   '0 0 24px rgba(245,158,11,0.35)',
        'glow-blue':   '0 0 24px rgba(59,130,246,0.30)',
        'glow-cyan':   '0 0 24px rgba(6,182,212,0.25)',
        'glow-violet': '0 0 24px rgba(139,92,246,0.25)',
        'glow-green':  '0 0 24px rgba(16,185,129,0.30)',
        'dark-card':   '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        'dark-hover':  '0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)',
        'cinematic':   '0 40px 120px rgba(0,0,0,0.8)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '96': '24rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
