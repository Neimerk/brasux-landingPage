/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import ProjectGallery from "./ProjectGallery";
import ArchServices from "./ArchServices";

export default function ArquiteturaTemplate({ data }: { data: Produto }) {
  const categories = ["Residencial", "Comercial", "Interiores", "Urbanismo", "Consultoria"];

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 selection:bg-neutral-200">
      
      {/* HERO ARQUITETURA - Foco em Minimalismo */}
      <header className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          <div className="lg:col-span-7">
            <span className="text-[10px] uppercase tracking-[0.6em] text-neutral-400 mb-6 block font-medium">
              Arquitetura & Design de Impacto
            </span>
            <h1 className="text-6xl md:text-9xl font-light leading-[0.85] tracking-tighter mb-10">
              {data.titulo} <span className="italic font-serif">Studio</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-500 max-w-lg mb-12 font-light leading-relaxed">
              {data.subtitulo} Projetos que traduzem identidade em espaços funcionais e atemporais em Florianópolis.
            </p>
            <ButtonWpp 
              phone="5548999999999" 
              message="Olá! Gostaria de falar sobre um novo projeto arquitetônico." 
              label="Iniciar meu Projeto"
              className="bg-neutral-900 text-white hover:bg-neutral-800 px-10 py-5 rounded-none transition-all tracking-widest uppercase text-xs"
            />
          </div>
        </div>
        
        {/* Background Image Abstract */}
        <div className="absolute right-0 top-0 w-full lg:w-1/2 h-full z-0 opacity-20 lg:opacity-100">
           <img 
             src="https://images.unsplash.com/photo-1487958449943-2429e8be8625" 
             alt="Arquitetura Minimalista" 
             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
           />
        </div>
      </header>

      <Marquee items={categories} speed="slow" className="bg-white border-y border-neutral-200 py-6 font-sans text-[10px] uppercase tracking-[0.5em] text-neutral-400" />

      {/* GALERIA DE PROJETOS */}
      <ProjectGallery />

      {/* SERVIÇOS TÉCNICOS */}
      <ArchServices />

      {/* FOOTER ARQUITETURA */}
      <footer className="py-20 bg-neutral-900 text-neutral-400">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-white text-3xl font-serif italic mb-8">BrasUX Arch</h2>
          <p className="text-[10px] uppercase tracking-[0.4em] mb-12">Florianópolis • Santa Catarina • Brasil</p>
          <div className="w-px h-20 bg-neutral-700 mx-auto mb-12"></div>
          <p className="font-mono text-[9px] uppercase tracking-widest opacity-30">
            © 2026 brasux_arch.sys --all-rights-reserved
          </p>
        </div>
      </footer>
    </main>
  );
}