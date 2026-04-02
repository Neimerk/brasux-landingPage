/* eslint-disable @next/next/no-img-element */

export default function ExhibitionList() {
  const exhibitions = [
    { 
      year: "2026", 
      title: "Caminhos do Jeca", 
      location: "Galeria CIC - Florianópolis", 
      type: "Solo Exhibition",
      img: "https://images.unsplash.com/photo-1554188248-986adbb73be4" 
    },
    { 
      year: "2025", 
      title: "Abstract Borders", 
      location: "MAC USP - São Paulo", 
      type: "Group Show",
      img: "https://images.unsplash.com/photo-1492033204854-141b8ee48561" 
    },
    { 
      year: "2024", 
      title: "Digital Soul", 
      location: "Louvre (Virtual Wing) - Paris", 
      type: "Collective",
      img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912" 
    }
  ];

  return (
    <section className="py-32 bg-white text-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none">
            Exposições <br /> <span className="text-zinc-300">& Projetos</span>
          </h2>
          <p className="text-xs uppercase tracking-[0.4em] font-mono text-zinc-400">Selected History</p>
        </div>

        <div className="border-t border-black">
          {exhibitions.map((ex, i) => (
            <div 
              key={i} 
              className="group relative border-b border-zinc-100 py-12 flex flex-col md:flex-row items-start md:items-center justify-between transition-all hover:px-4 cursor-none"
            >
              <div className="flex items-center gap-12 z-10">
                <span className="font-mono text-xs text-zinc-400">{ex.year}</span>
                <div>
                  <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter group-hover:italic transition-all">
                    {ex.title}
                  </h3>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-500 mt-2">{ex.location}</p>
                </div>
              </div>
              
              <span className="text-[10px] font-black uppercase tracking-[0.3em] mt-4 md:mt-0 opacity-40 group-hover:opacity-100 z-10">
                [{ex.type}]
              </span>

              {/* Floating Image Preview on Hover */}
              <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-48 h-64 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-500 scale-90 group-hover:scale-110 z-0 overflow-hidden shadow-2xl rotate-6">
                <img src={ex.img} alt={ex.title} className="w-full h-full object-cover grayscale" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}