/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./**/index.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          light: '#8EB9FC',   // Feature callout banners
          royal: '#274DEA',   // Ancla fuerte de marca (único fondo para texto blanco)
          mint: '#EBFFDC',    // Fondo principal de página
          yellow: '#FFF197',  // Badges, tags "New" y estados activos
          coral: '#FF513D',   // Botones de acción inmediata (con texto navy)
          navy: '#0B132B',    // Color primario de texto
          muted: '#475569',   // Color secundario de texto
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}