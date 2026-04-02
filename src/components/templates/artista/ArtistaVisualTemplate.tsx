/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";
import ArtworkGrid from "./ArtworkGrid";
import ExhibitionList from "./ExhibitionList";

export default function ArtistaVisualTemplate({ data }: { data: Produto }) {
  const concepts = ["Original Art", "Digital Collage", "Fine Art Prints", "Exhibitions 2026", "Florianópolis Scene"];

  return (
    <main className="min-h-screen bg-[#111] text-zinc-100 selection:bg-zinc-700 font-sans overflow-x-hidden">
      
      {/* HERO ARTISTA - Experimental e Impactante */}
      <header className="relative min-h-screen flex items-center justify-center py-20 px-6">
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-8">
            <span className="text-[10px] uppercase tracking-[0.8em] text-zinc-500 mb-8 block font-medium">
              Visual Arts & Creative Direction
            </span>
            <h1 className="text-7xl md:text-[12rem] font-black leading-[0.8] tracking-tighter mb-12 mix-blend-difference italic uppercase">
              {data.titulo}
            </h1>
            <div className="max-w-xl border-l border-zinc-800 pl-8">
              <p className="text-lg md:text-xl text-zinc-400 mb-10 font-light leading-relaxed">
                {data.subtitulo} Transformando caos em harmonia visual através de texturas, sombras e a essência da &quot;Brasilidade&quot;.
              </p>
              <ButtonWpp 
                phone="5548999999999" 
                message="Olá! Gostaria de falar sobre uma obra ou projeto artístico." 
                label="Comissionar Obra"
                className="bg-white text-black hover:bg-zinc-200 px-12 py-5 rounded-full transition-all tracking-widest uppercase text-xs font-bold shadow-[0_0_30px_rgba(255,255,255,0.1)]"
              />
            </div>
          </div>
          
          <div className="lg:col-span-4 hidden lg:block">
            <div className="aspect-3/4 bg-zinc-900 border border-zinc-800 p-4 rotate-3 hover:rotate-0 transition-transform duration-700">
               <img 
                 src="https://images.unsplash.com/photo-1549490349-8643362247b5" 
                 alt="Obra em Destaque" 
                 className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
               />
            </div>
          </div>
        </div>
      </header>

      <Marquee items={concepts} speed="slow" className="bg-zinc-100 text-black py-4 font-black text-[10px] uppercase tracking-[0.5em]" />

      {/* GALERIA ASSIMÉTRICA */}
      <ArtworkGrid />

      {/* INCREMENTO: ARTISTIC STATEMENT (Vibe Editorial/Minimalista) */}
      <section className="py-32 bg-zinc-900/50 border-y border-zinc-800">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-6">Manifesto do Artista</h2>
            <p className="text-3xl md:text-5xl font-serif italic text-zinc-300 leading-tight">
              &quot;Minha arte não busca respostas, mas sim esticar o tempo entre a percepção e a compreensão.&quot;
            </p>
            <div className="mt-12 h-px w-20 bg-zinc-700"></div>
            <p className="mt-8 text-zinc-500 font-mono text-sm uppercase tracking-widest">
              Alberto Neimerk — Curadoria BrasUX
            </p>
          </div>
          <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
            <div className="aspect-square bg-zinc-800 rounded-sm overflow-hidden grayscale">
               <img src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5" alt="Detail" className="w-full h-full object-cover opacity-50" />
            </div>
            <div className="aspect-square bg-zinc-800 rounded-sm overflow-hidden grayscale mt-8">
               <img src="https://images.unsplash.com/photo-1541701494587-cb58502866ab" alt="Detail" className="w-full h-full object-cover opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO DE EXPOSIÇÕES (Novo Componente) */}
      <ExhibitionList />

      {/* FOOTER ARTISTA */}
      <footer className="py-32 bg-black text-zinc-600 border-t border-zinc-900">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-zinc-100 text-2xl font-serif italic mb-6 uppercase tracking-tighter">
            {data.titulo} <span className="text-zinc-800">© 2026</span>
          </h2>
          <div className="flex justify-center gap-8 text-[10px] uppercase tracking-widest mb-12">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Behance</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.5em] opacity-30">
            render@brasux.art:~/canvas# push --final
          </p>
        </div>
      </footer>
    </main>
  );
}