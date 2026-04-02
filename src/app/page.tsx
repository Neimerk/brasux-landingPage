import { produtos } from '@/data/produtos';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-indigo-500 selection:text-white">
      
      {/* HERO SECTION - Foco em "Brasilidade" e Performance */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-24 px-6 border-b border-white/5">
        <div className="absolute top-0 right-0 w-125 h-125 bg-indigo-600/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="container mx-auto text-center relative z-10">
          <span className="text-indigo-400 font-mono text-xs uppercase tracking-[0.4em] mb-6 block">
            Multidisciplinary Design Studio
          </span>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
            Bras<span className="text-indigo-500">UX</span>: Estética <br/> que gera resultado.
          </h1>
          <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            Desenvolvemos <strong className='text-2xl text-amber-50 font-black'>landing pages</strong> de alta performance com foco em <span className="text-white font-medium italic">Brasilidade</span> e 
            conversão para qualquer nicho do mercado.
          </p>
          <div>
            <p className="text-indigo-100 font-bold text-xl">
              Estamos em promoção de lançamento da BrasUX -
            </p>
            <p className='text-indigo-300 font-bold text-2xl'>
              Landing Pages até pela metade do preço de mercado!
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-7">
            <Link 
              href="https://wa.me/5548984470474?text=Olá! Gostaria de solicitar um orçamento para uma Landing Page da BrasUX."
              target="_blank"
              className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-amber-500 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-amber-500/50"
            >
              Solicitar Orçamento
            </Link>
            <a href="#nichos" className="px-10 py-4 border border-white/20 text-white rounded-full font-bold hover:bg-white/5 transition-all">
              Explorar Ecossistema
            </a>
          </div>
        </div>
      </section>

      {/* GRID DE NICHOS - Agora com os 12 itens */}
      <section id="nichos" className="container mx-auto py-32 px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="max-w-xl text-left">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 uppercase">
              Nosso Ecossistema
            </h2>
            <p className="text-slate-500 text-lg">
              Soluções sob medida para alguns segmentos. Escolha o seu nicho e veja a mágica acontecer.
            </p>
          </div>
          <div className="text-slate-300 font-mono text-sm uppercase hidden md:block">
            Foundations / 2025 / SC
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {produtos.map((produto) => (
            <Link 
              key={produto.id} 
              href={`/lp/${produto.id}`}
              className="group relative bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-2xl hover:border-indigo-500/30 transition-all duration-500 flex flex-col justify-between min-h-[320px] overflow-hidden"
            >
              {/* Overlay Decorativo no Hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-full -translate-y-4 translate-x-4"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                   <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    ID: {produto.id}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-indigo-500 transition-colors"></div>
                </div>
                
                <h3 className="text-3xl font-black mb-3 group-hover:text-indigo-600 transition-colors">
                  {produto.titulo}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {produto.subtitulo}
                </p>
              </div>

              <div className="relative z-10 mt-auto flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-slate-900 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                Acessar Demonstração <span className="ml-2 text-indigo-500">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FOOTER MÍNIMO */}
      <footer className="bg-white border-t border-slate-100 py-12 px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-400 uppercase tracking-[0.5em]">
          <span>BrasUX © 2025 - Florianópolis</span>
          <div className="flex gap-8 mt-6 md:mt-0">
            <span>Next.js 15</span>
            <span>Tailwind CSS</span>
            <span>AI Driven</span>
          </div>
        </div>
      </footer>
    </main>
  );
}