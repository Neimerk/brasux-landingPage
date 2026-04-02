/* eslint-disable @next/next/no-img-element */

const categorias = [
  {
    id: 1,
    titulo: "Coleção Outono",
    subtitulo: "Estilo e Conforto",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
    gridSpan: "md:col-span-2"
  },
  {
    id: 2,
    titulo: "Acessórios",
    subtitulo: "Detalhes Únicos",
    image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d",
    gridSpan: "md:col-span-1"
  },
  {
    id: 3,
    titulo: "Ofertas",
    subtitulo: "Até 50% OFF",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
    gridSpan: "md:col-span-3"
  }
];

export default function FeaturedCategories() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categorias.map((cat) => (
            <div 
              key={cat.id} 
              className={`relative h-75 rounded-2xl overflow-hidden group cursor-pointer ${cat.gridSpan}`}
            >
              {/* Overlay de Gradiente */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10 transition-opacity group-hover:opacity-90"></div>
              
              {/* Imagem de Fundo */}
              <img 
                src={cat.image} 
                alt={cat.titulo} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Texto */}
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <span className="text-xs uppercase tracking-[0.2em] text-indigo-400 font-bold mb-2 block">
                  {cat.subtitulo}
                </span>
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase italic tracking-tighter">
                  {cat.titulo}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}