/* eslint-disable @next/next/no-img-element */

export default function ArtworkGrid() {
  const artworks = [
    { title: "Fractal Urbano", type: "Digital", img: "https://images.unsplash.com/photo-1541701494587-cb58502866ab" },
    { title: "Sombras da Ilha", type: "Oil on Canvas", img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5" },
    { title: "Jeca Moderno", type: "Mixed Media", img: "https://images.unsplash.com/photo-1515405848045-2d83a7a7283c" }
  ];

  return (
    <section className="py-32 bg-[#111]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {artworks.map((art, i) => (
            <div 
              key={i} 
              className={`relative group cursor-crosshair overflow-hidden border border-zinc-900 ${
                i === 0 ? "md:col-span-7 aspect-video" : 
                i === 1 ? "md:col-span-5 aspect-square md:mt-20" : 
                "md:col-span-12 aspect-21/9 md:-mt-10"
              }`}
            >
              <img 
                src={art.img} 
                alt={art.title} 
                className="w-full h-full object-cover transition-all duration-1000 scale-110 group-hover:scale-100 brightness-50 group-hover:brightness-100"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/80 to-transparent">
                <span className="text-[10px] uppercase text-zinc-400 tracking-widest mb-2">{art.type}</span>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">{art.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}