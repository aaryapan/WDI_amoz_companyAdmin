/**
 * Design System Tokens
 * Extracted from Figma design
 */

export const theme = {
  colors: {
    primary: {
      DEFAULT: '#35898B',
      light: '#EEFCFD',
      dark: '#286768',
      border: '#1F5051',
      hover: '#35898B',
      active: '#286768',
    },
    accent: {
      DEFAULT: '#EC5252',
      light: 'rgba(236, 82, 82, 0.05)',
    },
    font: {
      primary: '#000000',
      secondary: '#333333',
      tertiary: '#8A8A8A',
    },
    background: {
      DEFAULT: '#FFFFFF',
      overlay: 'rgba(0, 0, 0, 0.7)',
    },
  },
  typography: {
    fontFamily: {
      DEFAULT: '"Figtree", system-ui, -apple-system, sans-serif',
    },
    fontSize: {
      title: '31px',
      button: '22px',
      label: '18px',
      input: '16px',
      small: '14px',
      xs: '13px',
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      title: 1.2,
      normal: 1.5,
      button: 1,
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '10px',
    lg: '12px',
    xl: '15px',
    '2xl': '16px',
    '3xl': '24px',
    '4xl': '40px',
    '5xl': '60px',
  },
  borderRadius: {
    sm: '5px',
    input: '8px',
    button: '12px',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1440px',
  },
} as const;

export type Theme = typeof theme;

