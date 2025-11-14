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
          DEFAULT: '#35898B',
          light: '#EEFCFD',
          dark: '#286768',
          border: '#1F5051',
        },
        accent: {
          DEFAULT: '#EC5252',
          light: 'rgba(236, 82, 82, 0.05)',
        },
        'gray': {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      textColor: {
        'font-500': '#000000',
        'font-400': '#333333',
        'font-200': '#8A8A8A',
        'font-secondary': '#333333',
      },
      backgroundColor: {
        'accent-light': 'rgba(236, 82, 82, 0.05)',
      },
      fontFamily: {
        figtree: ['Figtree', 'sans-serif'],
      },
      fontSize: {
        'title': '31px',
        'button': '22px',
        'label': '18px',
        'input': '16px',
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '10': '10px',
        '12': '12px',
        '15': '15px',
        '16': '16px',
        '24': '24px',
        '40': '40px',
        '60': '60px',
      },
      borderRadius: {
        'input': '8px',
        'button': '12px',
        'card': '5px',
      },
    },
  },
  plugins: [],
};

