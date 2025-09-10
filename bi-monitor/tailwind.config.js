// ============================================
// CONFIGURAÇÃO DO TAILWIND CSS
// ============================================

/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        // Cores customizadas para o sistema
        colors: {
          primary: {
            50: '#eff6ff',
            100: '#dbeafe',
            200: '#bfdbfe',
            300: '#93c5fd',
            400: '#60a5fa',
            500: '#3b82f6',
            600: '#2563eb',
            700: '#1d4ed8',
            800: '#1e40af',
            900: '#1e3a8a',
          },
          success: {
            50: '#f0fdf4',
            100: '#dcfce7',
            200: '#bbf7d0',
            300: '#86efac',
            400: '#4ade80',
            500: '#22c55e',
            600: '#16a34a',
            700: '#15803d',
            800: '#166534',
            900: '#14532d',
          },
          danger: {
            50: '#fef2f2',
            100: '#fee2e2',
            200: '#fecaca',
            300: '#fca5a5',
            400: '#f87171',
            500: '#ef4444',
            600: '#dc2626',
            700: '#b91c1c',
            800: '#991b1b',
            900: '#7f1d1d',
          },
          warning: {
            50: '#fffbeb',
            100: '#fef3c7',
            200: '#fde68a',
            300: '#fcd34d',
            400: '#fbbf24',
            500: '#f59e0b',
            600: '#d97706',
            700: '#b45309',
            800: '#92400e',
            900: '#78350f',
          },
        },
        // Fontes customizadas
        fontFamily: {
          sans: [
            'Inter',
            '-apple-system',
            'BlinkMacSystemFont',
            'Segoe UI',
            'Roboto',
            'Helvetica Neue',
            'Arial',
            'sans-serif',
          ],
          mono: [
            'JetBrains Mono',
            'Fira Code',
            'Consolas',
            'Monaco',
            'monospace',
          ],
        },
        // Animações customizadas
        animation: {
          'fade-in': 'fadeIn 0.3s ease-out',
          'slide-in-right': 'slideInRight 0.3s ease-out',
          'slide-in-left': 'slideInLeft 0.3s ease-out',
          'bounce-subtle': 'bounceSubtle 2s infinite',
          'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        },
        // Keyframes para animações customizadas
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0', transform: 'translateY(10px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          slideInRight: {
            '0%': { opacity: '0', transform: 'translateX(20px)' },
            '100%': { opacity: '1', transform: 'translateX(0)' },
          },
          slideInLeft: {
            '0%': { opacity: '0', transform: 'translateX(-20px)' },
            '100%': { opacity: '1', transform: 'translateX(0)' },
          },
          bounceSubtle: {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-5px)' },
          },
        },
        // Sombras customizadas
        boxShadow: {
          'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
          'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        },
        // Breakpoints customizados
        screens: {
          'xs': '475px',
          '3xl': '1600px',
        },
        // Espaçamentos customizados
        spacing: {
          '18': '4.5rem',
          '88': '22rem',
          '100': '25rem',
          '112': '28rem',
          '128': '32rem',
        },
        // Border radius customizados
        borderRadius: {
          'xl2': '1rem',
          '2xl': '1.25rem',
          '3xl': '1.5rem',
        },
        // Z-index customizados
        zIndex: {
          '60': '60',
          '70': '70',
          '80': '80',
          '90': '90',
          '100': '100',
        },
      },
    },
    plugins: [
      // Plugin para formulários
      require('@tailwindcss/forms')({
        strategy: 'class', // Usar strategy class para não interferir em estilos existentes
      }),
      // Plugin para typography (se necessário)
      // require('@tailwindcss/typography'),
      
      // Plugin customizado para utilitários específicos do sistema
      function({ addUtilities, theme }) {
        const newUtilities = {
          '.scrollbar-thin': {
            'scrollbar-width': 'thin',
            'scrollbar-color': `${theme('colors.gray.400')} ${theme('colors.gray.200')}`,
          },
          '.scrollbar-webkit': {
            '&::-webkit-scrollbar': {
              width: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: theme('colors.gray.100'),
            },
            '&::-webkit-scrollbar-thumb': {
              'background-color': theme('colors.gray.300'),
              'border-radius': '20px',
              border: `2px solid ${theme('colors.gray.100')}`,
            },
          },
          '.text-shadow': {
            'text-shadow': '0 1px 3px rgba(0, 0, 0, 0.1)',
          },
          '.text-shadow-md': {
            'text-shadow': '0 2px 4px rgba(0, 0, 0, 0.15)',
          },
          '.text-shadow-lg': {
            'text-shadow': '0 4px 8px rgba(0, 0, 0, 0.2)',
          },
          '.backdrop-blur-xs': {
            'backdrop-filter': 'blur(2px)',
          },
        }
        
        addUtilities(newUtilities)
      }
    ],
  }