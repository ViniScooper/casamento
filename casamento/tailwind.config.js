/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            // AQUI VOCÊ CONTROLA AS CORES DO SITE
            colors: {
                'wedding-off-white': '#F8F8F8', // Cor do Fundo (Background)
                'wedding-sage': '#A9B4A0',      // Verde Principal (Botões, Detalhes)
                'wedding-gold': '#B8860B',      // Dourado (Títulos, Ícones)
                'wedding-charcoal': '#36454F',  // Cinza Escuro (Textos Principais)
                'wedding-pink': '#C4979C',      // Rosa Secundário (Detalhes suaves)
            },
            // AQUI VOCÊ CONTROLA AS FONTES
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'], // Fonte Elegante (Títulos)
                sans: ['Montserrat', 'sans-serif'],     // Fonte Moderna (Textos corridos)
            },
            animation: {
                'fade-in-up': 'fadeInUp 1s ease-out forwards',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
        },
    },
    plugins: [],
}
