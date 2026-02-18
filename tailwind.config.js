/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1770C8',      // Royal Blue (brand)
          dark: '#122745',         // Primary Navy (brand)
          light: '#39B7FF',        // Sky Blue (brand)
        },
        secondary: {
          DEFAULT: '#122745',      // Primary Navy (brand)
          dark: '#0A2A43',         // Darkest Navy (brand)
          light: '#1770C8',        // Royal Blue (brand)
        },
        accent: {
          DEFAULT: '#FF7C2D',      // Orange Accent (brand)
          dark: '#F97D22',         // Support Orange (brand)
          light: '#FFB366',        // Light orange
        },
        blue: {
          50: '#E8F3FC',           // Very light blue tint
          100: '#D1E7F9',          // Light blue tint
          200: '#A3CFF3',          // Lighter blue
          300: '#75B7ED',          // Light blue
          400: '#39B7FF',          // Sky Blue (brand)
          500: '#1970C8',          // Bright Blue (brand)
          600: '#1770C8',          // Royal Blue (brand)
          700: '#186FCC',          // Support blue (brand)
          800: '#122745',          // Primary Navy (brand)
          900: '#0A2A43',          // Darkest Navy (brand)
        },
        orange: {
          50: '#FFF4ED',           // Very light orange
          100: '#FFE9D9',          // Light orange tint
          200: '#FFD3B3',          // Lighter orange
          300: '#FFBD8D',          // Light orange
          400: '#FF9F56',          // Medium orange
          500: '#FF7C2D',          // Orange Accent (brand)
          600: '#F97D22',          // Support orange (brand)
          700: '#E56A0F',          // Dark orange
          800: '#CC5500',          // Darker orange
          900: '#993300',          // Darkest orange
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
      spacing: {
        128: '32rem',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        'space-grotesk': ['var(--font-space-grotesk)', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 25px -3px rgba(0, 0, 0, 0.04), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
        card: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)',
      },
    },
  },
  plugins: [],
};
