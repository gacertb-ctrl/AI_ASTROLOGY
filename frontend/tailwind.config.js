/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Temple-inspired color palette
                primary: {
                    50: '#fff8dc',
                    100: '#ffedb3',
                    200: '#ffd700', // Gold
                    300: '#ffb700',
                    400: '#ff9700',
                    500: '#ff7700',
                    600: '#e65c00',
                    700: '#cc4400',
                    800: '#b32d00',
                    900: '#8b0000', // Deep maroon
                },
                temple: {
                    gold: '#FFD700',
                    maroon: '#8B0000',
                    cream: '#FFF8DC',
                    bronze: '#CD7F32',
                    saffron: '#FF9933',
                },
            },
            fontFamily: {
                tamil: ['Noto Sans Tamil', 'sans-serif'],
                english: ['Inter', 'system-ui', 'sans-serif'],
            },
            backgroundImage: {
                'temple-pattern': "url('/assets/temple-pattern.svg')",
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
            },
            animation: {
                'float': 'float 3s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                glow: {
                    'from': { boxShadow: '0 0 10px #FFD700, 0 0 20px #FFD700' },
                    'to': { boxShadow: '0 0 20px #FFD700, 0 0 30px #FFD700' },
                },
            },
        },
    },
    plugins: [],
}
