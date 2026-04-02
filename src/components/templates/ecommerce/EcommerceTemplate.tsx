/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ProductGrid from "./ProductGrid";
import FeaturedCategories from "./FeaturedCategories";

export default function EcommerceTemplate({ data }: { data: Produto }) {
  const promo = [
    "Frete Grátis acima de R$200", 
    "10% OFF na primeira compra", 
    "Parcelamento em 12x", 
    "Suporte 24/7",
    "Entrega Flash em Floripa"
  ];

  return (
    <main className="min-h-screen bg-white text-gray-900 font-sans selection:bg-indigo-100">
      
      {/* HERO E-COMMERCE - O "Aperto de Mão" da Marca */}
      <header className="bg-indigo-600 py-20 md:py-32 text-white text-center px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-white via-transparent to-transparent scale-150"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <span className="uppercase tracking-[0.4em] text-[10px] md:text-xs font-black opacity-70 mb-6 block">
            Exclusive BrasUX Store Edition
          </span>
          <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter italic leading-[0.85] uppercase">
            {data.titulo}
          </h1>
          <p className="text-lg md:text-2xl opacity-90 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            {data.subtitulo} Curadoria exclusiva para quem não aceita o comum.
          </p>
          <div className="flex justify-center">
            <a href="#shop" className="bg-white text-indigo-600 px-12 py-5 font-bold text-xs uppercase tracking-[0.2em] hover:bg-gray-100 transition-all shadow-2xl hover:scale-105">
              Explorar Coleção
            </a>
          </div>
        </div>
      </header>

      {/* BARRA DE VANTAGENS */}
      <Marquee 
        items={promo} 
        speed="normal" 
        className="bg-gray-950 text-white py-5 font-bold uppercase text-[10px] tracking-[0.2em] border-y border-white/10" 
      />

      {/* SEÇÃO 01: CATEGORIAS EM DESTAQUE */}
      <FeaturedCategories />

      {/* SEÇÃO 02: VITRINE DE PRODUTOS */}
      <section id="shop">
        <ProductGrid />
      </section>

      {/* SEÇÃO DE CONFIANÇA - O toque BrasUX */}
      <section className="bg-indigo-50 py-24 border-y border-indigo-100">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          <div className="group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🛡️</div>
            <h4 className="font-black uppercase text-indigo-900 mb-2 tracking-tighter">Segurança Total</h4>
            <p className="text-sm text-indigo-700/70 italic leading-relaxed">Atendimento direto e humano via WhatsApp para total transparência em cada clique.</p>
          </div>
          <div className="group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">💎</div>
            <h4 className="font-black uppercase text-indigo-900 mb-2 tracking-tighter">Curadoria BrasUX</h4>
            <p className="text-sm text-indigo-700/70 italic leading-relaxed">Produtos selecionados com o rigor de design e "Brasilidade" que sua vida merece.</p>
          </div>
          <div className="group">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">⚡</div>
            <h4 className="font-black uppercase text-indigo-900 mb-2 tracking-tighter">Entrega Agilizada</h4>
            <p className="text-sm text-indigo-700/70 italic leading-relaxed">Logística otimizada para que seu pedido chegue em tempo recorde, sem burocracia.</p>
          </div>
        </div>
      </section>

      {/* FOOTER TERMINAL STYLE */}
      <footer className="bg-white py-16 text-center border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="inline-block bg-gray-50 px-6 py-2 rounded-full mb-8">
             <p className="text-gray-400 text-[10px] font-mono tracking-widest uppercase">
               root@brasux:~/store# checkout --success
             </p>
          </div>
          <p className="text-gray-300 text-[9px] uppercase tracking-[0.5em]">
            © 2026 BrasUX - Florianópolis/SC - Powered by Neimerk Intelligence
          </p>
        </div>
      </footer>
    </main>
  );
}