import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/templates/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Cores personalizadas para o tema dark da BrasUX
        dark: {
          bg: "#090909",
          card: "#111111",
          border: "#1a1a1a",
        },
        brasux: {
          DEFAULT: "#22c55e", // Verde vibrante da BrasUX (ex: Green 500)
          dark: "#0a2e1c", // Verde-petróleo muito escuro
          deep: "#05160e", // Quase preto, para contraste
        },
      },
      animation: {
        // Animação de Marquee (já existente)
        'marquee': 'marquee 30s linear infinite',
        'marquee-fast': 'marquee 15s linear infinite',
        // NOVA: Animação de Gradiente Fluido (30s para suavidade extrema)
        'gradient-slow': 'gradientBG 30s ease infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        // Definição do movimento do gradiente
        gradientBG: {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      // Utilitário para facilitar o uso do gradiente gigante
      backgroundSize: {
        '400%': '400% 400%',
      },
    },
  },
  plugins: [],
};

export default config;