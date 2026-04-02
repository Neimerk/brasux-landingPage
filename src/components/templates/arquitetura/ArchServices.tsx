
export default function ArchServices() {
  const services = [
    { n: "01", t: "Projeto Executivo", d: "Detalhamento técnico para obras sem imprevistos." },
    { n: "02", t: "Design de Interiores", d: "Mobiliário e iluminação sob medida para seu estilo." },
    { n: "03", t: "Aprovações Legais", d: "Gestão completa junto à prefeitura de Florianópolis." }
  ];

  return (
    <section className="py-32 border-t border-neutral-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {services.map((s, i) => (
            <div key={i} className="border-l border-neutral-200 pl-8 py-4">
              <span className="block text-neutral-300 font-mono text-sm mb-4 tracking-tighter">{s.n}</span>
              <h4 className="text-xl font-bold uppercase tracking-tighter mb-4">{s.t}</h4>
              <p className="text-neutral-500 font-light text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}