/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        sakura: {
          white: '#FFF8F8',
          pink: '#FFF1F4',
          blossom: '#F29AA3',
          rose: '#F7B8C8',
          peach: '#FFD6C8',
          lavender: '#D9C8F2',
          matcha: '#BFD8C1',
          ink: '#4B4453',
          muted: '#7A7383',
        },
        night: {
          bg: '#2F2836',
          card: '#38303F',
          blossom: '#F2A9B7',
          matcha: '#C8E6D1',
          text: '#F7F4F2',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(242, 154, 163, 0.12)',
        'glass-lg': '0 20px 50px rgba(242, 154, 163, 0.18)',
        soft: '0 4px 20px rgba(75, 68, 83, 0.06)',
        petal: '0 10px 30px rgba(247, 184, 200, 0.25)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'petal-fall': {
          '0%': { transform: 'translateY(-10vh) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '90%': { opacity: '0.6' },
          '100%': { transform: 'translateY(110vh) translateX(40px) rotate(360deg)', opacity: '0' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out',
        'slide-up': 'slide-up 0.5s ease-out',
        'petal-fall': 'petal-fall linear infinite',
        'soft-pulse': 'soft-pulse 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
