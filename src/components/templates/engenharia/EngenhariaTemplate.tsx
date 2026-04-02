/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import TechSpecs from "./TechSpecs";
import EngineeringGrid from "./EngineeringGrid";

export default function EngenhariaTemplate({ data }: { data: Produto }) {
  const sectors = ["Estrutural", "Elétrico", "HVAC / Ventilação", "Hidrossanitário", "PCI"];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100">
      
      {/* HERO ENGENHARIA - Foco em Precisão */}
      <header className="relative pt-32 pb-20 bg-slate-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-blue-500"></div>
              <span className="text-xs font-mono tracking-[0.3em] text-blue-400 uppercase">High Performance Engineering</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase">
              {data.titulo}
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed">
              {data.subtitulo} Soluções de engenharia com modelagem BIM e foco em eficiência operacional e segurança técnica.
            </p>
            <div className="flex flex-wrap gap-4">
              <ButtonWpp 
                phone="5548999999999" 
                message="Olá! Preciso de um orçamento para projeto de engenharia." 
                label="Solicitar Consultoria Técnica"
                className="bg-blue-600 text-white hover:bg-blue-500 px-8 py-4 rounded-none uppercase text-xs font-bold tracking-widest transition-all"
              />
            </div>
          </div>
          
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-cyan-500 opacity-20 blur group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative aspect-video bg-slate-800 overflow-hidden border border-slate-700">
               <img 
                 src="https://images.unsplash.com/photo-1581094794329-c8112a89af12" 
                 alt="Engenharia de Precisão" 
                 className="w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-700"
               />
            </div>
          </div>
        </div>

        {/* Blueprint Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/graphy.png")` }}>
        </div>
      </header>

      <Marquee items={sectors} speed="fast" className="bg-blue-600 text-white py-3 font-mono text-[10px] uppercase tracking-[0.3em] font-bold" />

      {/* GRID DE SERVIÇOS TÉCNICOS */}
      <EngineeringGrid />

      {/* SEÇÃO DE ESPECIFICAÇÕES (Tech Specs) */}
      <TechSpecs />

      {/* FOOTER ENGENHARIA */}
      <footer className="py-12 bg-slate-100 border-t border-slate-200">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h4 className="font-black text-xl tracking-tighter uppercase italic">BrasUX <span className="text-blue-600">Eng</span></h4>
            <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase tracking-widest">Calculated to Perfection</p>
          </div>
          <p className="text-[9px] font-mono text-slate-400 uppercase tracking-[0.4em]">
            built_with: [nextjs + bim_integration]
          </p>
        </div>
      </footer>
    </main>
  );
}