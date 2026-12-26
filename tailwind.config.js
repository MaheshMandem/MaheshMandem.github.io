/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: {
          950: '#050811',
          900: '#080D1A',
          850: '#0D1424',
          800: '#121B2F',
          700: '#1A2640',
        },
        electric: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        violetaccent: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
      },
      backgroundImage: {
        'engineering-grid':
          'linear-gradient(to right, rgba(148, 163, 184, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.05) 1px, transparent 1px)',
        'hero-radial':
          'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(59, 130, 246, 0.18), transparent 70%), radial-gradient(ellipse 60% 45% at 85% 20%, rgba(139, 92, 246, 0.14), transparent 65%)',
      },
      backgroundSize: {
        'grid-36': '36px 36px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 6, 23, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        'glow-blue': '0 0 28px -6px rgba(59, 130, 246, 0.45)',
        'glow-violet': '0 0 28px -6px rgba(139, 92, 246, 0.4)',
      },
    },
  },
  plugins: [],
};
