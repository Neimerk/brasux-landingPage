import type { Config } from "tailwindcss";

const config: Config = {
  // Define onde o Tailwind deve procurar por classes
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Extensão da paleta de cores para os nichos da BrasUX
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      // Configuração das animações personalizadas para as Landing Pages
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-fast': 'marquee 12s linear infinite',
      },
      // Keyframes para o efeito de deslize infinito
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;