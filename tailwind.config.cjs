/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './App.tsx',
    './components/**/*.{ts,tsx}',
    './interim_app/**/*.{html,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1E3A8A',
        'brand-orange': '#F97316',
        
        // Unigenome Clinical Tokens - Blue Primary & Warm Orange Secondary Accents
        primary: '#1d4ed8',
        'primary-hover': '#1e40af',
        'primary-container': '#eff6ff',
        'primary-fixed': '#dbeafe',
        'primary-fixed-dim': '#bfdbfe',
        'on-primary': '#ffffff',
        'on-primary-container': '#1e3a8a',
        'on-primary-fixed': '#172554',
        'on-primary-fixed-variant': '#1e40af',
        
        secondary: '#ea580c',
        'secondary-hover': '#c2410c',
        'secondary-container': '#fff7ed',
        'secondary-fixed': '#ffedd5',
        'secondary-fixed-dim': '#fed7aa',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#9a3412',
        'on-secondary-fixed': '#7c2d12',
        'on-secondary-fixed-variant': '#c2410c',
        
        tertiary: '#0d9488',
        'tertiary-container': '#f0fdfa',
        'tertiary-fixed': '#ccfbf1',
        'tertiary-fixed-dim': '#99f6e4',
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#115e59',
        'on-tertiary-fixed': '#134e4a',
        'on-tertiary-fixed-variant': '#0f766e',
        
        surface: '#fcfaf8',
        'surface-bright': '#ffffff',
        'surface-dim': '#f4f4f5',
        'surface-variant': '#f4f4f5',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f8fafc',
        'surface-container': '#f1f5f9',
        'surface-container-high': '#e2e8f0',
        'surface-container-highest': '#cbd5e1',
        
        background: '#fcfaf8',
        'on-background': '#1c1917',
        'on-surface': '#1c1917',
        'on-surface-variant': '#57534e',
        outline: '#64748b',
        'outline-variant': '#e2e8f0',
        
        error: '#ba1a1a',
        'error-container': '#ffdad6',
        'on-error': '#ffffff',
        'on-error-container': '#93000a',
        
        card: '#ffffff',
        'card-foreground': '#1c1917',
        border: '#e7e5e4',
        input: '#f8f5f0',
        ring: '#f97316',
      },
      fontFamily: {
        sans: ['Inter', 'DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'DM Mono', 'monospace'],
        headline: ['Inter', 'sans-serif'],
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.5s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
