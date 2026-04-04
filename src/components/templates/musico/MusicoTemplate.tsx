/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import MediaCenter from "./MediaCenter";
import TourDates from "./TourDates";
import ButtonWpp from "../shared/ButtonWpp";

export default function MusicoTemplate({ data }: { data: Produto }) {
  const tourKeywords = ["New Single Out", "Europe Tour 2026", "Live Studio", "Mixing & Mastering", "25+ Years Experience"];

  return (
    <main className="min-h-screen bg-[#050505] text-white font-sans selection:bg-purple-500 overflow-x-hidden">
      
      {/* HERO SECTION - Estética Studio Noir */}
      <header className="relative min-h-[90vh] md:h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6">
        {/* Glows de Fundo (Vibe de Estúdio) */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <h1 className="text-6xl md:text-[15rem] font-black tracking-tighter z-10 opacity-5 absolute top-20 md:top-32 uppercase italic select-none">
          Acoustic
        </h1>

        <div className="z-20 container mx-auto">
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="w-12 h-px bg-purple-500 opacity-50"></div>
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.6em] text-purple-400">Professional Audio Engine</span>
            <div className="w-12 h-px bg-purple-500 opacity-50"></div>
          </div>

          <h2 className="text-6xl md:text-[9rem] font-black z-20 tracking-tighter mb-8 uppercase leading-[0.85] italic drop-shadow-2xl">
            {data.titulo}
          </h2>
          
          <p className="text-base md:text-2xl z-20 max-w-3xl mx-auto text-gray-400 font-light tracking-tight mb-12 leading-relaxed">
            {data.subtitulo}. Elevando a sonoridade brasileira com precisão técnica e alma analógica.
          </p>

          <div className="z-20 flex flex-col md:flex-row gap-6 justify-center">
            <a href="#media" className="bg-white text-black px-12 py-5 font-bold text-xs uppercase tracking-[0.2em] hover:bg-purple-600 hover:text-white transition-all shadow-xl hover:scale-105">
              OUVIR AGORA
            </a>
            <a href="#tour" className="border border-white/20 px-12 py-5 font-bold text-xs uppercase tracking-[0.2em] hover:border-purple-500 transition-all">
              TOUR 2026
            </a>
          </div>
        </div>

        {/* Efeito REC */}
        <div className="absolute bottom-10 right-10 flex items-center gap-3 opacity-40">
           <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
           <span className="text-[10px] font-mono uppercase tracking-widest">Mastering_Active</span>
        </div>

        {/* Background Image Abstract */}
        <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0 opacity-20 lg:opacity-100">
           <img 
             src="/assets/musico/cantor.png" 
             alt="Caixa de Luz Residencial" 
             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
           />
        </div>
      </header>

      <Marquee items={tourKeywords} speed="fast" className="bg-purple-600 text-black py-5 font-black uppercase italic border-y border-purple-400" />

      {/* MEDIA CENTER - O Som da BrasUX */}
      <section id="media" className="bg-linear-to-b from-[#050505] to-zinc-950">
        <MediaCenter />
      </section>

      {/* TOUR DATES - Agenda Europa */}
      <section id="tour">
        <TourDates />
      </section>

      {/* BOOKING / ATENDIMENTO */}
      <section className="container mx-auto px-6 py-32 text-center">
        <div className="max-w-4xl mx-auto border border-white/5 bg-zinc-900/30 p-12 md:p-20 rounded-2xl backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-purple-500 to-transparent"></div>
          
          <h3 className="text-4xl md:text-6xl font-black uppercase italic mb-8 tracking-tighter">
            Booking & <span className="text-purple-500">Imprensa</span>
          </h3>
          <p className="text-gray-400 max-w-xl mx-auto mb-12 leading-relaxed text-lg font-light">
            Interessado em levar a sonoridade da BrasUX para o seu festival ou evento corporativo? 
            Atendimento direto para orçamentos e press kits.
          </p>
          <ButtonWpp 
            phone="5548999999999" 
            message="Olá! Gostaria de falar sobre o agendamento de shows e disponibilidade de datas." 
            label="Solicitar Orçamento via WhatsApp"
            className="bg-purple-600 text-white hover:bg-purple-500 px-12 py-6 rounded-none shadow-2xl"
          />
        </div>
      </section>

      {/* FOOTER - Vibe Mixer Analógico */}
      <footer className="py-20 bg-black border-t border-white/5 text-center">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center gap-8">
            <div className="flex gap-1 items-end h-8">
              {[...Array(24)].map((_, i) => (
                <div key={i} 
                     className={`w-1 transition-all duration-300 ${i > 20 ? 'bg-red-500 h-8' : i > 15 ? 'bg-yellow-500 h-6' : 'bg-purple-600 h-4'} opacity-30 animate-pulse`} 
                     style={{ animationDelay: `${i * 50}ms` }}>
                </div>
              ))}
            </div>
            
            <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.5em]">
              audio.engine@brasux:~/studio# gain --set:max
            </p>
            
            <div className="w-12 h-px bg-zinc-800"></div>
            
            <p className="text-zinc-600 text-[9px] uppercase tracking-[0.3em] font-bold">
              © 2026 BRASUX_AUDIO • FLORIANÓPOLIS • SC • BRASIL
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}