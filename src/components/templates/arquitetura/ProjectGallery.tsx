/* eslint-disable @next/next/no-img-element */

export default function ProjectGallery() {
  const projects = [
    { title: "Casa da Lagoa", img: "/assets/arquitetura/arquitetura-casa.jpg" },
    { title: "Escritório Tech SC", img: "/assets/arquitetura/arquitetura-escritorio.jpeg" },
    { title: "Loft Minimalista", img: "/assets/arquitetura/arquitetura-loft.jpeg" },
    { title: "Residência Urbana", img: "/assets/arquitetura/arquitetura-residencial.jpeg" },
    { title: "Consultoria de Design", img: "/assets/arquitetura/arquitetura-refinada.jpg" },
    { title: "Projeto Comercial", img: "/assets/arquitetura/arquitetura-urbana.jpg" },
  ];

  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map((p, i) => (
            <div key={i} className="group relative overflow-hidden aspect-3/4 bg-neutral-100">
              <img 
                src={p.img} 
                alt={p.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                <p className="text-white font-serif italic text-2xl">{p.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}