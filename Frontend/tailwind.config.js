/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                "primary": "#137fec",
                "background-light": "#f6f7f8",
                "background-dark": "#101922",
                "card-dark": "#1a2632",
                "surface-dark": "#15202b",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
            animation: {
                'placeholder-cycle': 'placeholderCycle 9s ease-in-out infinite',
                'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
            },
            keyframes: {
                placeholderCycle: {
                    '0%, 30%': { opacity: '1' },
                    '33%, 63%': { opacity: '0' },
                    '66%, 96%': { opacity: '1' },
                    '100%': { opacity: '1' }
                }
            }
        },
    },
    plugins: [],
}
