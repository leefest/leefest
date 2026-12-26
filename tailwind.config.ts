import type { Config } from 'tailwindcss'

// The logo is black ink on white paper, so the site is too.
// All other colour comes from the posters and photographs.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#131313',
        paper: '#f7f7f5',
        rule: '#c9c9c4',
        quiet: '#63635e',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        opening: ['clamp(2.5rem, 6.6vw, 6.25rem)', { lineHeight: '0.98', letterSpacing: '-0.045em' }],
        display: ['clamp(2.1rem, 4.6vw, 4.25rem)', { lineHeight: '1.04', letterSpacing: '-0.035em' }],
        title: ['clamp(1.85rem, 3vw, 2.75rem)', { lineHeight: '1.08', letterSpacing: '-0.03em' }],
        lead: ['clamp(1.15rem, 1.5vw, 1.375rem)', { lineHeight: '1.45', letterSpacing: '-0.012em' }],
      },
    },
  },
  plugins: [],
}
export default config
