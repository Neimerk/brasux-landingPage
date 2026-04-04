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
      <header className="relative pt-32 pb-20 border-b border-slate-100 overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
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
                phone="5548984470474" 
                message="Olá! Preciso de assistência jurídica especializada." 
                label="Falar com um Advogado"
                className="bg-slate-900 text-white hover:bg-slate-800 px-8 py-4 rounded-none uppercase text-xs font-bold tracking-widest transition-all"
              />
            </div>
          </div>
          
          {/* CONTAINER TRANSPARENTE - A estátua transita livremente aqui */}
          <div className="relative aspect-4/5 flex items-center justify-center">
            <img 
              src="/assets/advocacia/estatua-da-justica.png" 
              alt="Direito e Justiça - BrasUX" 
              className="w-full h-full object-contain grayscale transition-all duration-1000 hover:grayscale-0 hover:scale-[1.03] drop-shadow-sm"
            />
          </div>
        </div>

        {/* Marca d'água sutil ao fundo para preencher o espaço branco com sofisticação */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[20rem] font-black text-slate-50/50 pointer-events-none select-none z-0">
          LEX
        </div>
      </header>

      <Marquee items={values} speed="slow" className="bg-slate-900 text-white py-4 font-sans font-bold uppercase text-[15px] tracking-[0.4em]" />

      {/* GRADE DE ESPECIALIDADES */}
      <ExpertiseGrid />

      {/* BLOCO DE DESTAQUE: FRASE DE IMPACTO + IMAGEM */}
      <section className="bg-white py-24 container mx-auto px-6 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* IMAGEM DO ADVOGADO: DESTAQUE COM EFEITOS BRASUX */}
          <div className="relative aspect-4/5 flex items-center justify-center group">
            <img 
              src="/assets/advocacia/advogado.png"
              alt="Advocacia Especializada BrasUX"
              className="w-full h-full object-contain grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-[1.02] drop-shadow-2xl z-10"
            />
            {/* Círculo de fundo sutil para dar profundidade sem ter fundo sólido */}
            <div className="absolute inset-0 bg-slate-50 rounded-full scale-90 z-0 opacity-50 blur-3xl"></div>
          </div>

          {/* FRASE DE IMPACTO: O FOCO DA SEÇÃO */}
          <div className="flex flex-col">
            <div className="w-20 h-1 bg-slate-900 mb-10"></div>
            
            <blockquote className="relative">
              <span className="absolute -top-10 -left-8 text-8xl text-slate-100 font-black serif select-none">“</span>
              <h2 className="text-4xl md:text-6xl font-black mb-8 italic uppercase tracking-tighter leading-[1.1] text-slate-900">
                Tradição para <br />
                <span className="text-slate-400 font-light">Proteger o Futuro.</span>
              </h2>
              <p className="text-slate-500 text-xl md:text-2xl leading-relaxed font-light italic border-l-4 border-slate-200 pl-8">
                Unimos o rigor da advocacia clássica à agilidade do mundo digital para entregar segurança jurídica real em Santa Catarina.
              </p>
            </blockquote>
            
            {/* Botão de ação rápida integrado ao destaque */}
            <div className="mt-12">
              <ButtonWpp 
                phone="5548984470474" 
                message="Olá! Desejo uma consulta especializada." 
                label="Agendar Consultoria"
                className="bg-slate-900 text-white hover:bg-slate-800 px-10 py-5 rounded-none uppercase text-xs font-bold tracking-[0.2em]"
              />
            </div>
          </div>
        </div>
      </section>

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
        <div>
          <img 
            src="/assets/advocacia/estante-de-livros.jpg"
            alt="Escritório de Advocacia com estante de livros jurídicos"
            className="w-full h-full object-contain transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-[1.02] drop-shadow-2xl z-10"
          />
        </div>
      </section>

      {/* TERMINAL DE TRIAGEM */}
      <LawTerminal />

      {/* RODAPÉ JURÍDICO */}
      <LawFooter />
      
    </main>
  );
}