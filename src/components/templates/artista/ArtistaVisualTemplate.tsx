/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import ArtworkGrid from "./ArtworkGrid";
import ExhibitionList from "./ExhibitionList";

export default function ArtistaVisualTemplate({ data }: { data: Produto }) {
  const concepts = ["Original Art", "Digital Collage", "Fine Art Prints", "Exhibitions 2026", "Florianópolis Scene"];

  return (
    <main className="min-h-screen bg-black text-zinc-100 selection:bg-purple-500/30 font-sans overflow-x-hidden">
      
      {/* HERO - PLASMA CYBER-VIOLET 
          Configuração: Transição entre Indigo Profundo, Roxo Elétrico e Lilás Suave.
          O efeito evita o 'amarelo' e foca na sofisticação do roxo tecnológico.
      */}
      <header className="relative min-h-screen flex items-center justify-center py-20 px-6 overflow-hidden 
          bg-linear-to-br from-[#0f172a] via-[#7c3aed] to-[#1e1b4b] 
          bg-size-[300%_300%] animate-plasma">
        
        {/* Camada de difusão: transforma o roxo em uma névoa etérea */}
        <div className="absolute inset-0 backdrop-blur-[120px] opacity-60 pointer-events-none"></div>

        {/* Textura de poeira estelar sutil para profundidade */}
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8">
            <span className="text-[10px] uppercase tracking-[0.8em] text-purple-300 mb-8 block font-medium drop-shadow-sm">
              Visual Arts & Creative Direction
            </span>
            
            {/* O mix-blend-difference no Roxo/Azul cria tons prateados e violetas profundos nas letras */}
            <h1 className="text-7xl md:text-[12rem] font-black leading-[0.8] tracking-tighter mb-12 mix-blend-difference italic uppercase text-white drop-shadow-2xl">
              {data.titulo}
            </h1>
            
            <div className="max-w-xl border-l-2 border-purple-500/50 pl-8">
              <p className="text-lg md:text-xl text-zinc-300 mb-10 font-light leading-relaxed">
                {data.subtitulo} Explorando a fronteira entre o digital e o orgânico através de matizes violetas e a precisão técnica da BrasUX.
              </p>
              <ButtonWpp 
                phone="5548999999999" 
                message="Olá! Gostaria de falar sobre um projeto artístico com a estética violeta da BrasUX." 
                label="Comissionar Obra"
                className="bg-white text-black hover:bg-purple-600 hover:text-white px-12 py-5 rounded-full transition-all tracking-widest uppercase text-xs font-bold shadow-[0_0_40px_rgba(168,85,247,0.4)]"
              />
            </div>
          </div>
          
          <div className="lg:col-span-4 hidden lg:block">
            {/* Moldura Flutuante com Glow Lilás sutil */}
            <div className="aspect-3/4 bg-zinc-900/40 border border-purple-500/20 backdrop-blur-md p-4 rotate-3 hover:rotate-0 transition-transform duration-700 shadow-[0_0_50px_rgba(124,58,237,0.2)]">
               <img 
                 src="/assets/artista/pintura3.jpeg" 
                 alt="Obra em Destaque" 
                 className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
               />
            </div>
          </div>
        </div>
      </header>

      <Marquee items={concepts} speed="slow" className="bg-white text-black py-4 font-black text-[11px] uppercase tracking-[0.5em]" />

      {/* GALERIA ASSIMÉTRICA */}
      <ArtworkGrid />

      {/* ARTISTIC STATEMENT - Editorial Violet Dark */}
      <section className="py-32 bg-[#08070b] border-y border-purple-900/20">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-xs uppercase tracking-[0.5em] text-purple-400 mb-6">Manifesto do Artista</h2>
            <p className="text-3xl md:text-5xl font-serif italic text-zinc-300 leading-tight">
              &quot;A cor é uma frequência; o roxo é o último estágio antes do invisível.&quot;
            </p>
            <div className="mt-12 h-px w-20 bg-purple-500/40"></div>
            <p className="mt-8 text-zinc-500 font-mono text-sm uppercase tracking-widest">
              Alberto Neimerk — Direção Criativa BrasUX
            </p>
          </div>
          <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
            <div className="aspect-square bg-zinc-800 rounded-sm overflow-hidden grayscale border border-purple-500/10">
               <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5" alt="Detail" className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity duration-700" />
            </div>
            <div className="aspect-square bg-zinc-800 rounded-sm overflow-hidden grayscale mt-8 border border-purple-500/10">
               <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab" alt="Detail" className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE EXPOSIÇÕES */}
      <ExhibitionList />

      {/* FOOTER ARTISTA */}
      <footer className="py-32 bg-black text-zinc-600 border-t border-zinc-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-zinc-100 text-2xl font-serif italic mb-6 uppercase tracking-tighter">
            {data.titulo} <span className="text-purple-900/30">© 2026</span>
          </h2>
          <div className="flex justify-center gap-8 text-[10px] uppercase tracking-widest mb-12">
            <a href="#" className="hover:text-purple-400 transition-colors">Instagram</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Behance</a>
            <a href="#" className="hover:text-purple-400 transition-colors">LinkedIn</a>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.5em] opacity-20">
            render@brasux.violet:~/canvas# push --prod
          </p>
        </div>
      </footer>
    </main>
  );
}