/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        energy: '#FF6200',
        cycling: '#00A651',
        graphite: '#111111',
        ivory: '#EEEEEE',
      },
      fontFamily: {
        display: ['Sora', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 18px 60px rgba(255, 98, 0, 0.22)',
        card: '0 18px 50px rgba(0, 0, 0, 0.32)',
      },
      backgroundImage: {
        'hero-grid':
          'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}