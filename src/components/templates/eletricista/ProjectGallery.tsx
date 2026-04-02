"use client";
/* eslint-disable @next/next/no-img-element */

export default function ProjectGallery() {
  const projects = [
    { 
      title: "Manutenção Industrial", 
      subtitle: "Painéis & Barramentos", 
      img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: "Projetos Prediais", 
      subtitle: "Infraestrutura & Redes", 
      img: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: "Sistemas Fotovoltaicos", 
      subtitle: "Energia Solar & Sustentabilidade", 
      img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800" 
    },
    { 
      title: "Automação & Smart", 
      subtitle: "Controle & Eficiência", 
      // Quarta imagem: Foco em tecnologia e iluminação técnica
      img: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800" 
    },
  ];

  return (
    <section className="py-24 container mx-auto px-6">
      {/* Grid ajustado para 2 colunas no desktop para fechar o quadrado 2x2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {projects.map((project, i) => (
          <div key={i} className="relative group overflow-hidden bg-zinc-900 rounded-xl aspect-[16/10] border border-zinc-800 shadow-2xl">
            <img 
              src={project.img} 
              alt={project.title} 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 opacity-40 group-hover:opacity-100 group-hover:scale-105"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://placehold.co/600x400/18181b/f59e0b?text=BrasUX+0${i + 1}`;
              }}
            />
            <div className="absolute inset-0 p-10 flex flex-col justify-end bg-gradient-to-t from-black via-black/40 to-transparent">
              <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white leading-none mb-3 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                {project.title}
              </h3>
              <div className="w-12 h-1 bg-amber-500 mb-4 transition-all duration-700 group-hover:w-full"></div>
              <p className="text-amber-500 text-[10px] font-mono uppercase tracking-[0.3em] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                {project.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}