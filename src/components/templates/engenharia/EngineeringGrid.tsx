/* eslint-disable react/jsx-no-comment-textnodes */

export default function EngineeringGrid() {
  const services = [
    { title: "Sistemas HVAC", desc: "Projetos de climatização e ventilação mecânica industrial e comercial." },
    { title: "Modelagem BIM", desc: "Integração total em Revit para detecção de interferências e precisão executiva." },
    { title: "Cálculo Estrutural", desc: "Dimensionamento otimizado para concreto armado e estruturas metálicas." },
    { title: "Eficiência Energética", desc: "Análise técnica para redução de custos operacionais e sustentabilidade." }
  ];

  return (
    <section className="py-24 container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-10 hover:bg-slate-50 transition-colors">
            <h4 className="text-sm font-black uppercase tracking-widest mb-4 text-blue-600 font-mono">
              // 0{i + 1}
            </h4>
            <h3 className="text-xl font-bold mb-4 tracking-tighter uppercase">{s.title}</h3>
            <p className="text-slate-500 text-sm font-light leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}