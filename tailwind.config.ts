import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx,mdx}', './content/**/*.{mdx,ts}'],
  theme: {
    extend: {}
  },
  plugins: []
} satisfies Config
