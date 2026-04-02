
const servicos = [
  {
    titulo: "Consulta de Rotina",
    desc: "Check-up completo e acompanhamento preventivo personalizado.",
    icon: "⚕️"
  },
  {
    titulo: "Exames Avançados",
    desc: "Diagnóstico por imagem e análises clínicas de alta precisão.",
    icon: "🔬"
  },
  {
    titulo: "Telemedicina",
    desc: "Atendimento remoto com a mesma segurança e sigilo do presencial.",
    icon: "💻"
  },
  {
    titulo: "Acompanhamento 24h",
    desc: "Suporte contínuo para pacientes em tratamento crônico.",
    icon: "🕒"
  }
];

export default function MedicalServices() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h3 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">
              Especialidades & Cuidados
            </h3>
            <p className="text-slate-500 font-light">
              Unimos tecnologia de ponta e um olhar humanizado para oferecer o melhor diagnóstico em Florianópolis.
            </p>
          </div>
          <span className="text-[10px] font-mono text-slate-300 uppercase tracking-[0.4em]">
            service_module_v1.0
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicos.map((servico, index) => (
            <div 
              key={index} 
              className="p-8 border border-slate-100 rounded-3xl hover:border-blue-200 hover:bg-blue-50/30 transition-all group"
            >
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform">
                {servico.icon}
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-tight">
                {servico.titulo}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed font-light italic">
                {servico.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}