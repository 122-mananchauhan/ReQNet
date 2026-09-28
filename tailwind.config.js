/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B0D12',
        foreground: '#F8FAFC',
        card: {
          DEFAULT: '#121620',
          foreground: '#F8FAFC',
        },
        panel: {
          DEFAULT: '#141A26',
          header: '#1A2130',
          hover: '#1E2638',
          border: '#242E42',
        },
        primary: {
          DEFAULT: '#3B82F6',
          foreground: '#FFFFFF',
          dark: '#1D4ED8',
        },
        emergency: {
          critical: '#EF4444',
          high: '#F97316',
          medium: '#EAB308',
          low: '#10B981',
        },
        status: {
          available: '#10B981',
          enroute: '#3B82F6',
          busy: '#F59E0B',
          offline: '#6B7280',
          critical: '#EF4444',
        },
        muted: {
          DEFAULT: '#94A3B8',
          foreground: '#64748B',
        },
        border: '#1E293B',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      }
    },
  },
  plugins: [],
}
