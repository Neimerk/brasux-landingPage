
export default function TeachingMethods() {
  const methods = [
    { title: "Plataforma IA", desc: "Acesso ao ecossistema NotaOn com simuladores inteligentes e correção via SimuLAI." },
    { title: "Metodologia Ativa", desc: "O aluno no centro do processo, focando na resolução de problemas complexos de exatas." },
    { title: "Dashboards de Estudo", desc: "Acompanhamento em tempo real da evolução pedagógica com análise de dados." }
  ];

  return (
    <section className="py-32 container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {methods.map((m, i) => (
          <div key={i} className="group p-10 bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-50 transition-all rounded-2xl">
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-8 font-black font-mono">
              0{i + 1}
            </div>
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4">{m.title}</h3>
            <p className="text-slate-500 font-light leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}