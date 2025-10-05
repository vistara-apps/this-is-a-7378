/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(142, 90%, 52%)',
        secondary: 'hsl(231, 48%, 48%)',
        accent: 'hsl(46, 96%, 56%)',
        success: 'hsl(142, 90%, 52%)',
        warning: 'hsl(46, 96%, 56%)',
        error: 'hsl(0, 84%, 60%)',
        background: 'hsl(220, 13%, 13%)',
        surface: 'hsl(220, 13%, 20%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220,13%,13%,0.12)',
        'popover': '0 16px 48px hsla(220,13%,13%,0.16)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(to bottom right, hsl(142, 90%, 52%), hsl(46, 96%, 56%))',
      },
      fontFamily: {
        'mono': ['ui-monospace', 'SFMono-Regular', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
}