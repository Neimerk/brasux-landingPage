/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import TeachingMethods from "./TeachingMethods";
import SocialProof from "./SocialProof";
import Imagem from "next/image";

export default function ProfessorTemplate({ data }: { data: Produto }) {
  const skills = ["Física & Matemática", "Preparação ENEM", "SimulAI Integration", "Mentoria Individual", "Didática Tech"];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 overflow-x-hidden">
      
      {/* HERO PROFESSOR - O Mentor como Protagonista */}
      <header className="relative pt-24 pb-16 md:pt-40 md:pb-32 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Vagas para Mentoria 2026
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8 uppercase italic">
              {data.titulo}
            </h1>
            
            <p className="text-xl md:text-3xl text-slate-500 max-w-2xl mb-12 font-light leading-tight">
              {data.subtitulo}. <span className="text-slate-900 font-medium">Educação baseada em dados</span> e foco em resultados reais.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <ButtonWpp 
                phone="5548999999999" 
                message="Olá! Gostaria de saber mais sobre as aulas e mentorias." 
                label="Agendar Aula Experimental"
                className="bg-emerald-600 text-white hover:bg-emerald-700 px-10 py-5 rounded-xl transition-all shadow-lg shadow-emerald-200 font-bold uppercase text-xs tracking-widest"
              />
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-emerald-500/10 rounded-full blur-3xl opacity-50"></div>
            <div className="relative aspect-4/5 bg-slate-100 rounded-3xl overflow-hidden border-8 border-white shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
               <img 
                 src="/assets/professor/professora.jpeg" 
                 alt="Professor Alberto" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
               />
               <div className="absolute bottom-0 left-0 w-full p-8 bg-linear-to-t from-emerald-900 to-transparent text-white">
                  <p className="text-sm font-mono opacity-80 mb-1">Especialista em Exatas</p>
                  <h4 className="text-2xl font-black uppercase italic tracking-tighter">NotaOn Ecosystem</h4>
               </div>
            </div>
          </div>
        </div>
      </header>

      <Marquee items={skills} speed="normal" className="bg-slate-900 text-emerald-400 py-4 font-black text-[13px] uppercase tracking-[0.5em]" />

      {/* METODOLOGIA DE ENSINO */}
      <TeachingMethods />

      {/* PROVA SOCIAL / RESULTADOS */}
      <SocialProof />

      <Imagem 
        src="/assets/professor/motion.gif" alt="Metodologia de Ensino" width={1200} height={800} className="w-full h-auto rounded-3xl shadow-lg border border-slate-200 mt-16" 
      />

      {/* FOOTER - Assinatura Educacional Tech */}
      <footer className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-block bg-slate-50 px-6 py-2 rounded-full mb-8 border border-slate-100">
             <p className="text-slate-400 text-[10px] font-mono tracking-widest uppercase">
               edu.sys@notaon:~/mentoria# status --success
             </p>
          </div>
          <p className="text-slate-300 text-[9px] uppercase tracking-[0.4em] font-bold">
            © 2026 BRASUX_EDU • FLORIANÓPOLIS • POWERED BY SIMULAI
          </p>
        </div>
      </footer>
    </main>
  );
}