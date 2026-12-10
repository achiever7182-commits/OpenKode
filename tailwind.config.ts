import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        'bg-2': 'var(--color-bg-2)',
        surface: 'var(--color-surface)',
        'surface-2': 'var(--color-surface-2)',
        'surface-3': 'var(--color-surface-3)',
        ink: 'var(--color-ink)',
        'ink-2': 'var(--color-ink-2)',
        'ink-3': 'var(--color-ink-3)',
        line: 'var(--color-line)',
        'line-strong': 'var(--color-line-strong)',
        indigo: 'var(--color-indigo)',
        cyan: 'var(--color-cyan)',
        background: 'var(--color-bg)',
        foreground: 'var(--color-ink)',
        primary: {
          DEFAULT: 'var(--color-violet)',
          foreground: '#0A0A0F',
        },
        muted: {
          DEFAULT: 'var(--color-surface-2)',
          foreground: 'var(--color-ink-2)',
        },
        border: 'var(--color-line)',
        violet: {
          DEFAULT: 'var(--color-violet)',
          glow: 'var(--color-violet-bright)',
          bright: 'var(--color-violet-bright)',
          deep: 'var(--color-violet-deep)',
          soft: 'var(--color-violet-soft)',
        },
      },
      fontFamily: {
        sans: ['"Geist Sans"', '"Geist Sans Fallback"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '20px',
        control: '12px',
        pill: '999px',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0, 0, 0, 0.2)',
        md: '0 16px 40px -16px rgba(0, 0, 0, 0.45)',
        glow: '0 0 48px -12px rgba(139, 108, 246, 0.35)',
      },
      maxWidth: {
        container: '1440px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}

export default config
