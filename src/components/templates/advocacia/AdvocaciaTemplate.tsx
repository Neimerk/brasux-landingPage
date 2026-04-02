/* eslint-disable @next/next/no-img-element */

import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";

// IMPORTE DIRETO DOS ARQUIVOS (Evita o loop circular)
import ExpertiseGrid from "./ExpertiseGrid";
import LawTerminal from "./LawTerminal";
import LawFooter from "./LawFooter";

export default function AdvocaciaTemplate({ data }: { data: Produto }) {
  const values = ["Sigilo Absoluto", "Atendimento Personalizado", "Ética Profissional", "Soluções Ágeis"];

  return (
    <main className="min-h-screen bg-white text-slate-900 font-serif selection:bg-slate-200">
      
      {/* HERO ADVOCACIA */}
      <header className="relative pt-32 pb-20 border-b border-slate-100">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-16 h-1 bg-slate-900 mb-8"></div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 leading-[0.9] tracking-tighter uppercase italic">
              {data.titulo}
            </h1>
            <p className="text-lg md:text-2xl text-slate-500 max-w-xl mb-12 font-light leading-relaxed">
              {data.subtitulo} Defesa técnica especializada com foco em resultados e segurança jurídica em Florianópolis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonWpp 
                phone="5548999999999" 
                message="Olá! Preciso de assistência jurídica especializada." 
                label="Falar com um Advogado"
                className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-4 rounded-none"
              />
            </div>
          </div>
          
          <div className="relative aspect-4/5 bg-slate-200 shadow-2xl overflow-hidden">
             <img 
               src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f" 
               alt="Direito e Justiça" 
               className="w-full h-full object-cover grayscale"
             />
             <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply"></div>
          </div>
        </div>
      </header>

      <Marquee items={values} speed="slow" className="bg-slate-900 text-white py-4 font-sans font-bold uppercase text-[10px] tracking-[0.4em]" />

      {/* GRADE DE ESPECIALIDADES */}
      <ExpertiseGrid />

      {/* SEÇÃO SOBRE O ESCRITÓRIO */}
      <section className="py-24 container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-8 italic uppercase tracking-tighter">Tradição em Inovar</h2>
          <p className="text-slate-600 text-xl leading-relaxed mb-12 font-light">
            Nosso escritório une o rigor da advocacia tradicional às novas demandas do mundo digital. Atuamos em Santa Catarina oferecendo suporte jurídico estratégico para pessoas físicas e empresas que buscam excelência e agilidade na resolução de conflitos.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 border-y border-slate-100 py-12">
            <div>
              <span className="block text-2xl font-black uppercase italic">OAB/SC</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">Inscrição Profissional</span>
            </div>
            <div>
              <span className="block text-2xl font-black uppercase italic">10+ Anos</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">Atuação Jurídica</span>
            </div>
            <div className="hidden md:block">
              <span className="block text-2xl font-black uppercase italic">Floripa</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">Sede Presencial</span>
            </div>
          </div>
        </div>
      </section>

      {/* TERMINAL DE TRIAGEM */}
      <LawTerminal />

      {/* RODAPÉ JURÍDICO (Substituiu o antigo simples) */}
      <LawFooter />
      
    </main>
  );
}