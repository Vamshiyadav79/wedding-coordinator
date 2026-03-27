export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#121212',
          surface: '#1E1E1E',
          elevated: '#2A2A2A',
          border: '#333333',
          text: {
            primary: '#FFFFFF',
            secondary: '#B3B3B3',
            tertiary: '#808080',
          }
        },
        light: {
          bg: '#FAFAFA',
          surface: '#FFFFFF',
          elevated: '#F5F5F5',
          border: '#E5E5E5',
          text: {
            primary: '#1A1A1A',
            secondary: '#666666',
            tertiary: '#999999',
          }
        },
        brand: {
          primary: '#6366F1',
          secondary: '#8B5CF6',
          accent: '#EC4899',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 24px rgba(0, 0, 0, 0.08)',
        'premium-lg': '0 8px 40px rgba(0, 0, 0, 0.12)',
      }
    },
  },
  plugins: [],
}
