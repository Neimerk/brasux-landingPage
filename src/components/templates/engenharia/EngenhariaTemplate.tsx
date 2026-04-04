/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import TechSpecs from "./TechSpecs";
import EngineeringGrid from "./EngineeringGrid";

export default function EngenhariaTemplate({ data }: { data: Produto }) {
  // Setores focados no mercado de Floripa
  const sectors = ["Construção Civil", "Modelagem BIM", "Cálculo Estrutural", "Instalações Prediais", "Gerenciamento de Obras"];

  return (
    // Alterado para o padrão Verde da logo BrasUX
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100">
      
      <header className="relative pt-32 pb-20 bg-slate-950 text-white overflow-hidden">
        {/* Luz de fundo Verde Esmeralda */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 blur-[120px] rounded-full"></div>
        
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-emerald-500"></div>
              <span className="text-xs font-mono tracking-[0.3em] text-emerald-400 uppercase">Civil & Structural Performance</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase italic">
              {data.titulo} <br/> 
              <span className="text-emerald-500 underline decoration-white/10">Resultados</span> Reais.
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed">
              Soluções integradas para o mercado de <strong className="text-white">Florianópolis</strong>. Do cálculo estrutural à gestão BIM, garantimos segurança e viabilidade econômica para seu empreendimento.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonWpp 
                phone="5548984470474" 
                message="Olá! Gostaria de uma consultoria técnica para meu projeto de engenharia." 
                label="Solicitar Consultoria Técnica"
                className="bg-emerald-600 text-white hover:bg-emerald-500 px-8 py-5 rounded-none uppercase text-xs font-black tracking-widest transition-all shadow-xl shadow-emerald-900/20"
              />
            </div>
          </div>
          
          {/* Imagem de Impacto: Engenheiro com Planta */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-emerald-500 opacity-20 blur group-hover:opacity-40 transition duration-700"></div>
            <div className="relative aspect-video bg-slate-800 overflow-hidden border border-white/5">
               <img 
                 src="/assets/engenharia/engenheiro-em-obra.png" 
                 alt="Engenharia de Elite BrasUX" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
               />
            </div>
            {/* Tag flutuante de Disponibilidade */}
            <div className="absolute -bottom-4 -left-4 bg-emerald-600 text-[10px] font-bold px-6 py-2 uppercase tracking-widest text-white shadow-2xl">
              Unidade Florianópolis: Ativa
            </div>
          </div>
        </div>
      </header>

      {/* Marquee em Verde Esmeralda */}
      <Marquee items={sectors} speed="normal" className="bg-emerald-600 text-white py-4 font-mono text-[14px] uppercase tracking-[0.4em] font-black border-y border-white/10" />

      {/* GRID DE IMAGENS DE OBRAS (Novas e Válidas) */}
      <section className="bg-white py-20 px-6 border-b border-slate-100">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Imagem 1: Foco em Maquinário (Robustez) - SUBSTÍTUIÇÃO DEFINITIVA */}
            <img 
              src="/assets/engenharia/homem-trabalhando.jpg" 
              className="h-64 w-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all" 
              alt="Obra BrasUX - Escala" 
            />
            
            {/* Imagem 2: MANTIDA (Engenheira em Campo) */}
            <img 
              src="/assets/engenharia/construcao-civil.jpeg" 
              className="h-64 w-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all md:mt-8" 
              alt="Obra BrasUX - Gestão" 
            />
            
            {/* Imagem 3: Detalhe de Estrutura (Precisão) - SUBSTÍTUIÇÃO DEFINITIVA */}
            <img 
              src="/assets/engenharia/terreno-tratores.jpeg" 
              className="h-64 w-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all" 
              alt="Obra BrasUX - Estrutura" 
            />
            
            {/* Imagem 4: MANTIDA (Vista Aérea sutil) */}
            <img 
              src="/assets/engenharia/soldador.png" 
              className="h-64 w-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all md:mt-8" 
              alt="Obra BrasUX - Ecossistema" 
            />
        </div>
      </section>

      <EngineeringGrid />
      <TechSpecs />

      <img 
        src="/assets/engenharia/visao-arquitetonica.jpg" 
        className="h-64 w-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all" 
        alt="Obra BrasUX - Escala" 
      />

      <footer className="py-16 bg-slate-950 text-slate-500 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h4 className="font-black text-2xl tracking-tighter uppercase italic text-white">BrasUX <span className="text-emerald-500 text-sm">ENG</span></h4>
            <p className="text-[10px] font-mono mt-2 uppercase tracking-[0.3em]">Built to endure • © 2026</p>
          </div>
          <p className="text-[9px] font-mono uppercase tracking-[0.5em] hover:text-emerald-400 transition-colors cursor-crosshair">
            [nextjs + bim_integration + floripa_market]
          </p>
        </div>
      </footer>
    </main>
  );
}