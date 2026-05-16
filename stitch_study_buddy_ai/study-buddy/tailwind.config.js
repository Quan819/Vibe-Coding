/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: '#faf9f5',
        'surface-dim': '#dbdad6',
        'surface-bright': '#faf9f5',
        'surface-container': '#efeeea',
        'on-surface': '#1b1c1a',
        outline: '#8e706c',
        primary: '#570000',
        'on-primary': '#ffffff',
        'primary-container': '#800000',
        'on-primary-container': '#ff8371',
        secondary: '#635d5a',
        'on-secondary': '#ffffff',
        tertiary: '#3a210d',
        'on-tertiary': '#ffffff',
        background: '#faf9f5',
        'on-background': '#1b1c1a',
      },
      fontFamily: {
        sans: ['Geist', 'sans-serif'],
        mono: ['Geist Mono', 'monospace'],
      },
      borderRadius: {
        'xl': '20px', // As requested for main containers
      },
    },
  },
  plugins: [],
}
