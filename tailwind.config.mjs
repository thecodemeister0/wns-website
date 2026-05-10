/** @type {import('tailwindcss').Config} */
const config = {
  theme: {
    extend: {
      colors: {
        'wns-orange': '#E07509',
        'wns-dark': '#1a1a1a', // A very dark gray, close to black
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'], // Body/UI font
        heading: ['Bebas Neue', 'sans-serif'], // Display/headings font
      },
      typography: {
        DEFAULT: {
          css: [
            {
              '--tw-prose-body': 'var(--text)',
              '--tw-prose-headings': 'var(--text)',
              h1: {
                fontWeight: 'normal',
                marginBottom: '0.25em',
                fontFamily: 'Bebas Neue, sans-serif', // Apply Bebas Neue to headings
              },
              h2: {
                fontFamily: 'Bebas Neue, sans-serif', // Apply Bebas Neue to headings
              },
              h3: {
                fontFamily: 'Bebas Neue, sans-serif', // Apply Bebas Neue to headings
              },
              h4: {
                fontFamily: 'Bebas Neue, sans-serif', // Apply Bebas Neue to headings
              },
              h5: {
                fontFamily: 'Bebas Neue, sans-serif', // Apply Bebas Neue to headings
              },
              h6: {
                fontFamily: 'Bebas Neue, sans-serif', // Apply Bebas Neue to headings
              },
            },
          ],
        },
        base: {
          css: [
            {
              h1: {
                fontSize: '2.5rem',
              },
              h2: {
                fontSize: '1.25rem',
                fontWeight: 600,
              },
            },
          ],
        },
        md: {
          css: [
            {
              h1: {
                fontSize: '3.5rem',
              },
              h2: {
                fontSize: '1.5rem',
              },
            },
          ],
        },
      },
    },
  },
}

export default config
