import { produtos } from '@/data/produtos';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    // bg-white para a Home limpa, mas selection em Verde Esmeralda
    <main className="min-h-screen bg-[#fafafa] text-slate-900 selection:bg-emerald-600 selection:text-white">
      
      {/* HERO SECTION - Fundo ultra-escuro da logo com efeitos de luz VERDES */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-24 px-6 border-b border-white/5">
        {/* Efeitos de luz VERDES (Esmeralda/Lima) combinando com a logo */}
        <div className="absolute top-0 right-0 w-125 h-125 bg-emerald-700/10 blur-[130px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-90 h-90 bg-lime-800/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto text-center relative z-10">
          
          {/* LOGO CENTRALIZADA E IDENTIDADE */}
          <div className="flex flex-col items-center mb-10">
            <Image 
              src="/assets/shared/logo-brasux.png" 
              alt="Produtos BrasUX SoluTec" 
              width={320} // Aumentada um pouco para destaque
              height={320} 
              className="mb-6 drop-shadow-[0_0_20px_rgba(16,185,129,0.4)]" // Sombra Verde Esmeralda
            />
            {/* Texto de apoio em Verde Esmeralda Claro */}
            <span className="text-emerald-300 font-mono text-xs uppercase tracking-[0.5em] block">
              Produtos BrasUX • High-End Landing Pages
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9] uppercase italic">
            Não tenha apenas um site, mas<br/>
            {/* Destaque em Verde Lima Vibrante */}
            <span className="text-lime-400">Uma máquina</span> de vendas.
          </h1>

          <p className="text-lg md:text-2xl text-slate-400 max-w-4xl mx-auto mb-10 font-light leading-relaxed">
            Sua postura frente à concorrência define seu faturamento. Criamos <strong className='text-white font-black uppercase'>Landing Pages de Elite</strong> que transmitem autoridade imediata e garantem a melhor <span className="text-emerald-400 font-medium italic underline decoration-emerald-500/50">captação de clientes</span> do mercado brasileiro.
          </p>

          {/* BADGE DE PROMOÇÃO - Borda em gradiente VERDE */}
          <div className="inline-block mb-12 transform -rotate-1">
            <div className="bg-linear-to-r from-emerald-600 to-lime-500 p-px rounded-2xl shadow-[0_0_35px_rgba(16,185,129,0.3)]">
              <div className="bg-slate-950 px-8 py-4 rounded-2xl">
                {/* Texto em Esmeralda Claro */}
                <p className="text-emerald-100 font-bold text-lg md:text-xl">
                  🔥 OFERTA DE LANÇAMENTO BRASUX
                </p>
                {/* Dourado mantido para contraste forte, mas em um tom Ambar Amarelado */}
                <p className='text-yellow-400 font-black text-2xl md:text-3xl tracking-tight'>
                  50% OFF NO VALOR DE MERCADO
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <Link 
              href="https://wa.me/5548984470474?text=Olá! Quero aproveitar a promoção de lançamento da BrasUX SoluTec e dominar meu mercado."
              target="_blank"
              // Botão Verde Esmeralda com hover Verde Lima
              className="px-10 py-5 bg-emerald-600 text-white font-black rounded-full hover:bg-lime-500 transition-all duration-300 shadow-[0_10px_25px_rgba(16,185,129,0.4)] hover:shadow-[0_10px_30px_rgba(163,230,53,0.5)] hover:scale-105 uppercase text-sm tracking-widest text-shadow"
            >
              Garantir Minha Vaga
            </Link>
            <a href="#nichos" className="px-10 py-5 border border-white/20 text-white rounded-full font-bold hover:bg-white/5 transition-all uppercase text-sm tracking-widest">
              Ver Modelos de Elite
            </a>
          </div>
        </div>
      </section>

      {/* GRID DE NICHOS */}
      <section id="nichos" className="container mx-auto py-32 px-6">
        {/* Borda lateral acentuada em Verde Esmeralda */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6 border-l-4 border-emerald-600 pl-8">
          <div className="max-w-xl text-left">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 uppercase italic">
              Ecossistema <span className="text-emerald-600">BrasUX</span>
            </h2>
            <p className="text-slate-500 text-lg">
              Modelos projetados sob a ótica da neurociência aplicada ao design. Escolha seu nicho e <span className='font-bold text-slate-800'>supere sua concorrência hoje mesmo.</span>
            </p>
          </div>
          <div className="text-slate-300 font-mono text-sm uppercase hidden md:block">
            Engineering / 2026 / Floripa
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {produtos.map((produto) => (
            <Link 
              key={produto.id} 
              href={`/lp/${produto.id}`}
              // Hover dos cards muda para borda Verde Esmeralda e fundo Esmeralda sutil
              className="group relative bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-2xl hover:border-emerald-500/30 transition-all duration-500 flex flex-col justify-between min-h-80 overflow-hidden"
            >
              {/* Overlay Decorativo Verde Esmeralda sutil no hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-bl-full -translate-y-4 translate-x-4"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                   <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                    SÉRIE: {produto.id.toUpperCase()}
                  </span>
                  {/* Ponto de animação em Verde Esmeralda */}
                  <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-emerald-600 transition-colors animate-pulse"></div>
                </div>
                
                <h3 className="text-3xl font-black mb-3 group-hover:text-emerald-700 transition-colors uppercase italic tracking-tighter">
                  {produto.titulo}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-light">
                  {produto.subtitulo}
                </p>
              </div>

              {/* Texto de ação em Verde Esmeralda */}
              <div className="relative z-10 mt-auto flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600 opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                Visualizar Projeto <span className="ml-2">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 border-t border-white/5 py-16 px-6">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 uppercase tracking-[0.5em]">
          <span>Produtos BrasUX © 2026 — Florianópolis/SC</span>
          <div className="flex gap-8 mt-6 md:mt-0">
            {/* Hovers do footer em Verde Esmeralda */}
            <span className="hover:text-emerald-400 cursor-help">Tecnologia Própria</span>
            <span className="hover:text-emerald-400 cursor-help">Design Thinking</span>
          </div>
        </div>
      </footer>
    </main>
  );
}