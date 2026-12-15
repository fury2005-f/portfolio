export default {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./public/**/*.html"
  ],
  theme: {
    extend: {
      colors: Object.fromEntries([
        'paper', 'paper-2', 'paper-3', 'ink', 'ink-2', 'muted', 'rule', 'rule-2',
        'accent', 'accent-ink', 'live', 'primary', 'midnight', 'navy', 'indigo',
        'storm', 'aqua', 'mint', 'royal', 'lavender', 'fuchsia', 'orange', 'sand',
        'sandstone', 'sun', 'amber', 'brimstone', 'coral',
      ].map(name => [name, `var(--color-${name})`])),
      animation: {
        orbit: 'orbit 50s linear infinite',
        marquee: 'marquee 50s linear infinite',
        'marquee-vertical': 'marquee-vertical 50s linear infinite',
      },
      keyframes: {
        orbit: {
          '0%': {
            transform: 'rotate(calc(var(--angle) * 1deg)) translateY(calc(var(--radius) * 1px)) rotate(calc(var(--angle) * -1deg))',
          },
          '100%': {
            transform: 'rotate(calc(var(--angle) * 1deg + 360deg)) translateY(calc(var(--radius) * 1px)) rotate(calc((var(--angle) * -1deg) - 360deg))',
          },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
        'marquee-vertical': {
          from: { transform: 'translateY(0)' },
          to: { transform: 'translateY(calc(-100% - var(--gap)))' },
        },
      },
    },
  },
  plugins: [],
}