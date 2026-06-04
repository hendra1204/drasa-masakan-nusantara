/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Palet Nusantara modern
        nusa: {
          cream: '#FAF6EF', // latar utama (light)
          green: '#3F6B43', // hijau daun (primary)
          'green-soft': '#5C8A5F', // aksen hijau
          wood: '#7B5237', // coklat kayu
          spice: '#E08A3C', // orange rempah (accent / CTA)
          ink: '#2C2A26', // teks gelap
          // dark mode
          night: '#1C1A17', // background gelap
          surface: '#26231F', // surface gelap
          mist: '#F1EBDD', // teks terang
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        // Font wordmark brand (menyerupai logo d'Rasa)
        brand: ['"Baloo 2"', 'system-ui', 'cursive'],
      },
      boxShadow: {
        soft: '0 4px 20px -8px rgba(44, 42, 38, 0.15)',
        lift: '0 18px 40px -16px rgba(44, 42, 38, 0.28)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
      },
    },
  },
  plugins: [],
}
