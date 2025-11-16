import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#2D6A4F',
        'brand-secondary': '#52B788',
        'brand-accent': '#95D5B2',
      },
    },
  },
  plugins: [],
}
export default config
