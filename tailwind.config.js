/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: "#0D9488", // Teal
                    light: "#CCFBF1",   // Light teal for backgrounds
                    dark: "#0F766E",    // Darker teal for hover
                },
                secondary: {
                    DEFAULT: "#4338CA", // Purple/Indigo
                    dark: "#3730A3",
                },
                gray: {
                    50: "#F9FAFB",
                    100: "#F3F4F6",
                    200: "#E5E7EB",
                    300: "#D1D5DB",
                    400: "#9CA3AF",
                    500: "#6B7280",
                    600: "#4B5563",
                    700: "#374151",
                    800: "#1F2937",
                    900: "#111827",
                },
                success: {
                    DEFAULT: "#10B981", // Green
                    light: "#D1FAE5",
                },
                warning: {
                    DEFAULT: "#F59E0B", // Amber
                    light: "#FEF3C7",
                },
                danger: {
                    DEFAULT: "#EF4444", // Red
                    light: "#FEE2E2",
                }
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
    ],
};