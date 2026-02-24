/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0f1c',
                card: 'rgba(17, 25, 40, 0.75)',
                primary: '#3b82f6', // blue accent
                primaryHover: '#2563eb',
                text: '#f8fafc',
                muted: '#94a3b8',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backdropBlur: {
                glass: '16px',
            }
        },
    },
    plugins: [],
}
