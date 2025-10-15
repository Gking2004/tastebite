/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./**/*.{html,js}", "!./node_modules"],
    theme: {
      extend: {
        container: {
          padding: '1.5rem',
          center: true,
          screens: {
            sm: '1296px',
            md: '1296px',
            lg: '1296px',
            xl: '1296px',
            '2xl': '1296px',
          },
        },
        fontFamily: {
          'sans': 'Space Grotesk',
          'mono': 'IBM Plex Mono',
        },
        colors: {
          primary: '#ffd803',
          secondary: '#392396',
          accent: '#e3f6f5',
        },
      },
    },
    plugins: [
      require('daisyui'),
    ],
    daisyui: {
      themes: [
        {
          light: {
            ...require("daisyui/src/theming/themes")["light"],
            primary: '#ffd803',
            secondary: '#392396',
            accent: '#e3f6f5',
          }
        }
      ]
    }
  }