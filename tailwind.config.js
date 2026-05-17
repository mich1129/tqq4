/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: '#1e293b',
        secondary: '#3b82f6',
        accent: '#f97316',
        background: '#f8fafc',
        surface: '#ffffff',
        editor: '#1e1f2c',
        code: '#282a36',
        output: '#fefcf5',
        error: '#b91c1c',
        errorBg: '#fee2e2',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
        mono: ['Fira Code', 'Cascadia Code', 'monospace'],
      },
      borderRadius: {
        'xl': '1.5rem',
      },
      animation: {
        'spin-slow': 'spin 2s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
