/* eslint-disable @next/next/no-img-element */
export default function SmileGallery() {
  const images = [
    "https://images.unsplash.com/photo-1597764690523-15bea4c581c9",
    "https://images.unsplash.com/photo-1516203173041-99713cc55ca9",
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl font-black uppercase tracking-widest mb-12 border-l-4 border-emerald-500 pl-4">Resultados BrasUX</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div key={i} className="aspect-video bg-slate-100 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img src={img} alt="Resultado Tratamento" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}