/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B1B3D', // Deep Navy
          dark: '#060F24',
        },
        secondary: {
          DEFAULT: '#1D3557', // Slate Blue
        },
        accent: {
          green: {
            DEFAULT: '#2D6A4F', // Muted Green
            light: '#52B788', // Light Green hover
          }
        },
        warm: {
          white: '#FAF9F6', // Warm Off-White
        },
        charcoal: '#212529',
        muted: '#6C757D',
        border: '#E9ECEF',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 4px 25px -5px rgba(11, 27, 61, 0.05)',
        premiumHover: '0 20px 40px -15px rgba(11, 27, 61, 0.1)',
      }
    },
  },
  plugins: [],
}
