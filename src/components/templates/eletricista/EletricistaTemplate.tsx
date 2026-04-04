/* eslint-disable react/jsx-no-comment-textnodes */
/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import ProjectGallery from "./ProjectGallery";

export default function EletricistaTemplate({ data }: { data: Produto }) {
  const tags = ["Atendimento 24h", "Norma NR10", "Padrão Celesc", "Instalações Industriais", "Laudos Técnicos"];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-amber-500/30 overflow-x-hidden">
      
      {/* 1. HERO - ESTÉTICA POWER GRID */}
      <header className="relative py-24 md:py-44 overflow-hidden border-b border-zinc-900 bg-linear-to-b from-zinc-900/30 to-black">
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-sm">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500">Plantão Elétrico Florianópolis</span>
          </div>

          <h1 className="text-6xl md:text-[10rem] font-black mb-8 leading-[0.8] tracking-tighter italic uppercase text-white">
            {data.titulo}
          </h1>
          
          <p className="text-xl md:text-3xl text-zinc-400 max-w-2xl mb-12 font-light leading-tight">
            {data.subtitulo}. Soluções seguras com o rigor técnico da **BrasUX**.
          </p>

          <ButtonWpp 
            phone="5548999999999" 
            message="Olá! Preciso de um eletricista urgente." 
            label="Chamar Plantão 24h"
            className="bg-amber-500 text-black hover:bg-amber-400 px-12 py-6 rounded-none font-black uppercase text-xs tracking-widest"
          />
        </div>

        {/* Background Image Abstract */}
        <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0 opacity-20 lg:opacity-100">
           <img 
             src="/assets/eletricista/caixa-de-luz.png" 
             alt="Caixa de Luz Residencial" 
             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
           />
        </div>
      </header>

      <Marquee items={tags} speed="normal" className="bg-zinc-900 text-amber-500 py-5 font-bold uppercase text-[17px] tracking-[0.4em] border-b border-zinc-800" />

      {/* 2. GALERIA DE PROJETOS - INTEGRADA */}
      <ProjectGallery />

      {/* 3. DIFERENCIAIS DE SEGURANÇA */}
      <section className="py-32 bg-black border-y border-zinc-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none">
              Segurança <br /> <span className="text-zinc-700">Sem Compromisso</span>
            </h2>
            <p className="text-zinc-500 max-w-sm text-sm uppercase tracking-widest leading-relaxed font-light">
              Conformidade total com as normas brasileiras de eletricidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800">
            {[
              { title: "NR10 & NR35", desc: "Certificação para trabalhos em altura e baixa/alta tensão." },
              { title: "Instrumentação", desc: "Uso de multímetros e alicates Fluke de alta precisão." },
              { title: "Projetos ART", desc: "Emissão de Responsabilidade Técnica em cada intervenção." },
              { title: "Material Premium", desc: "Apenas condutores e disjuntores de primeira linha." }
            ].map((item, i) => (
              <div key={i} className="bg-black p-10 hover:bg-zinc-900 transition-colors group">
                <span className="text-amber-500 font-mono text-xs mb-6 block">0{i + 1} //</span>
                <h3 className="text-xl font-bold uppercase mb-4 group-hover:text-amber-500">{item.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed uppercase tracking-tighter">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ESPECIALIZAÇÃO */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
             <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-12 text-white">Expertise em <br/><span className="text-amber-500">Sistemas Críticos</span></h2>
             <ul className="space-y-6 text-zinc-400">
                {["Subestações e Transformadores", "Sistemas de Aterramento e SPDA", "Automação e Iluminação", "Termografia"].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 border-b border-zinc-900 pb-4">
                    <span className="w-1 h-1 bg-amber-500"></span>
                    <span className="font-bold uppercase text-[10px] tracking-widest">{item}</span>
                  </li>
                ))}
             </ul>
          </div>
          <div className="bg-zinc-900 p-12 border-l-4 border-amber-500">
             <h4 className="text-amber-500 font-black uppercase tracking-widest text-[10px] mb-6 underline decoration-zinc-700 underline-offset-8">Manutenção Preventiva</h4>
             <p className="text-zinc-400 leading-relaxed italic text-lg font-light">
               &quot;Evite paradas em sua operação. Oferecemos contratos de manutenção com relatórios técnicos detalhados.&quot;
             </p>
          </div>
        </div>
      </section>

      <img 
        src="/assets/eletricista/eletrica.jpg"
        alt="Eletricista em Ação"
        className="w-full h-full object-cover"
      />

      {/* 5. FAQ */}
      <section className="py-32 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl font-black uppercase tracking-[0.5em] mb-16 text-center text-zinc-700 italic">Suporte Técnico</h2>
          <div className="space-y-4">
            {[
              { q: "Qual o tempo médio de atendimento?", a: "Para Florianópolis, nosso tempo médio é de 45 a 60 minutos." },
              { q: "Atendem padrão Celesc?", a: "Sim, cuidamos de toda a adequação e vistoria em Santa Catarina." },
              { q: "O orçamento tem custo?", a: "Orçamentos preliminares via WhatsApp são gratuitos." }
            ].map((faq, i) => (
              <details key={i} className="group border border-zinc-900 rounded-lg p-6 bg-zinc-900/10 cursor-pointer">
                <summary className="list-none flex justify-between items-center font-bold uppercase tracking-tight text-zinc-400 group-hover:text-amber-500">
                  {faq.q}
                  <span className="text-amber-500">+</span>
                </summary>
                <p className="mt-4 text-zinc-500 text-sm font-light border-t border-zinc-900 pt-4 italic">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 border-t border-zinc-900 bg-black">
        <div className="container mx-auto px-6 flex flex-col items-center gap-6">
           <div className="h-px w-24 bg-amber-500 animate-pulse"></div>
           <p className="font-mono text-[9px] uppercase tracking-[0.5em] text-zinc-700">
             power.grid@brasux:~/electric# current --stable
           </p>
           <p className="text-[9px] text-zinc-900 uppercase font-black tracking-widest">© 2026 BRASUX TECHNOLOGY SOLUTIONS</p>
        </div>
      </footer>
    </main>
  );
}