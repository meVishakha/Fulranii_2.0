/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./**/*.html",
    "./**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Fulrani Green Theme Colors
        'fulrani': {
          'primary': '#0A400C',
          'primary-light': '#1a5a1e',
          'primary-dark': '#052806',
          'secondary': '#CADCAE',
          'secondary-light': '#E8F5E8',
          'secondary-dark': '#B8D4BA',
          'accent': '#2D5A30',
          'accent-light': '#4A7C4D',
          'accent-dark': '#1E3D21',
        }
      },
      fontFamily: {
        'kanit': ['Kanit', 'Arial', 'sans-serif'],
      },
      animation: {
        'underline-slide': 'underlineSlide 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        underlineSlide: {
          '0%': { width: '0', left: '50%' },
          '100%': { width: '80%', left: '50%' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      },
      backdropBlur: {
        'xs': '2px',
      },
      boxShadow: {
        'fulrani': '0 4px 20px rgba(10, 64, 12, 0.1)',
        'fulrani-lg': '0 8px 30px rgba(10, 64, 12, 0.15)',
      }
    },
  },
  plugins: [],
}
