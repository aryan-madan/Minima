/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./App.tsx",
    "./index.tsx",
    "./sections/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bg-primary': 'var(--color-bg-primary)',
        'bg-secondary': 'var(--color-bg-secondary)',
        'bg-tertiary': 'var(--color-bg-tertiary)',
        'bg-inset': 'var(--color-bg-inset)',
        'bg-accent': 'var(--color-bg-accent)',
        'bg-accent-hover': 'var(--color-bg-accent-hover)',
        'bg-accent-strong': 'var(--color-bg-accent-strong)',
        'bg-accent-strong-hover': 'var(--color-bg-accent-strong-hover)',
        'bg-destructive': 'var(--color-bg-destructive)',
        'bg-destructive-hover': 'var(--color-bg-destructive-hover)',

        'text-primary': 'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-tertiary': 'var(--color-text-tertiary)',
        'text-accent': 'var(--color-text-accent)',
        'text-on-accent': 'var(--color-text-on-accent)',
        'text-destructive': 'var(--color-text-destructive)',

        'border-primary': 'var(--color-border-primary)',
        'border-secondary': 'var(--color-border-secondary)',
        'border-accent': 'var(--color-border-accent)',
        'border-destructive': 'var(--color-border-destructive)',

        'shadow-accent': 'var(--color-shadow-accent)',

        'bg-success': 'var(--color-bg-success)',
        'bg-success-hover': 'var(--color-bg-success-hover)',
        'text-success': 'var(--color-text-success)',
        'success-strong': 'var(--color-bg-success-strong)',
        'success-strong-hover': 'var(--color-bg-success-strong-hover)',
        'warning-strong': 'var(--color-bg-warning-strong)',
        'warning-strong-hover': 'var(--color-bg-warning-strong-hover)',
        'brand-green': '#29A83A',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'success-strong/20': '0 10px 15px -3px rgba(var(--color-shadow-success-value), 0.2), 0 4px 6px -4px rgba(var(--color-shadow-success-value), 0.2)',
        'warning-strong/20': '0 10px 15px -3px rgba(var(--color-shadow-warning-value), 0.2), 0 4px 6px -4px rgba(var(--color-shadow-warning-value), 0.2)',
      }
    },
  },
  plugins: [],
}
