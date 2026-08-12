/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f7f3',
          100: '#dbeee2',
          200: '#b8ddc7',
          300: '#8bc4a5',
          400: '#5aa47f',
          500: '#3a8462',
          600: '#28684d',
          700: '#1f4d3a',
          800: '#1a3e30',
          900: '#153228',
          950: '#0a1b16',
        },
        sage: {
          50: '#f4f6f4',
          100: '#e4ebe4',
          200: '#c9d8c8',
          300: '#a6bfa4',
          400: '#6b9080',
          500: '#547566',
          600: '#425e52',
        },
        gold: {
          50: '#faf5ec',
          100: '#f2e5cd',
          200: '#e5cba0',
          300: '#d6ac74',
          400: '#c9a876',
          500: '#b98f52',
          600: '#9c7440',
          700: '#7d5c34',
        },
        cream: {
          50: '#fefdfb',
          100: '#faf6ee',
          200: '#f4ecd9',
        },
        ink: {
          700: '#3a3a32',
          800: '#2b2b25',
          900: '#1c1c17',
        },
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-work-sans)', 'sans-serif'],
        devanagari: ['var(--font-noto-devanagari)', 'sans-serif'],
      },
      borderRadius: {
        petal: '63% 37% 54% 46% / 43% 39% 61% 57%',
        'petal-2': '42% 58% 70% 30% / 45% 45% 55% 55%',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(-4deg)' },
        },
        bloom: {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        drift: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.35' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'floatSlow 10s ease-in-out infinite',
        bloom: 'bloom 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        drift: 'drift 40s linear infinite',
        shimmer: 'shimmer 4s ease-in-out infinite',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(31, 77, 58, 0.25)',
        card: '0 10px 30px -10px rgba(31, 77, 58, 0.15)',
      },
      backgroundImage: {
        'leaf-grid': "radial-gradient(circle at 1px 1px, rgba(31,77,58,0.08) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
