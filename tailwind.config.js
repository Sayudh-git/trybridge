/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Geist', 'system-ui', 'sans-serif'],
                serif: ['"Playfair Display"', 'serif'],
            },
            colors: {
                brand: {
                    bg: '#080810',
                    text: '#F5F5F0',
                    accent: '#7C3AED',
                    subtext: '#6B7280',
                    divider: '#1F1F2E',
                }
            }
        },
    },
    plugins: [],
}
