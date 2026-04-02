/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import TreatmentGrid from "./TreatmentGrid";
import SmileGallery from "./SmileGallery";
import BusinessHours from "./BusinessHours";
import ButtonWpp from "../shared/ButtonWpp";

export default function OdontologiaTemplate({ data }: { data: Produto }) {
  const benefits = ["Scanner Itero", "Ambiente Premium", "Sedação Consciente", "Urgência 24h"];

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 overflow-x-hidden">
      
      {/* HERO ODONTOLOGIA */}
      <header className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <span className="text-emerald-600 font-black uppercase text-xs tracking-[0.3em] mb-4 block">
               Odontologia Digital & Estética
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[0.9] tracking-tighter uppercase italic">
              {data.titulo}
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 max-w-xl mb-12 font-light italic">
              {data.subtitulo} Redescubra o prazer de sorrir com as técnicas mais avançadas de Florianópolis.
            </p>
            <ButtonWpp 
              phone="5548999999999" 
              message="Olá! Gostaria de agendar uma avaliação odontológica na BrasUX." 
              label="Agende sua Avaliação"
              className="bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-200"
            />
          </div>

          <div className="relative aspect-square bg-slate-100 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white group">
             <img 
               src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95" 
               alt="Sorriso Perfeito" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
             />
          </div>
        </div>
        <div className="absolute -top-20 -right-20 w-150 h-150 bg-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      </header>

      <Marquee items={benefits} speed="normal" className="bg-emerald-600 text-white py-4 font-black uppercase italic text-xs tracking-widest shadow-lg" />

      {/* GRADE DE TRATAMENTOS */}
      <TreatmentGrid />

      {/* GALERIA DE RESULTADOS */}
      <SmileGallery />

      {/* HORÁRIOS E UNIDADES */}
      <BusinessHours />

      {/* FOOTER TERMINAL STYLE */}
      <footer className="py-12 bg-slate-950 text-center">
        <p className="text-emerald-500/30 text-[10px] font-mono uppercase tracking-[0.4em]">
           root@brasux:~/odontologia# smile-status --perfect
        </p>
      </footer>
    </main>
  );
}