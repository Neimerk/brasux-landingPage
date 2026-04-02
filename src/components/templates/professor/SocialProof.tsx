/* eslint-disable @next/next/no-img-element */

const stats = [
  { label: "Alunos Aprovados", value: "1.2k+" },
  { label: "Média na Redação", value: "920" },
  { label: "Questões Resolvidas", value: "50k+" },
  { label: "Anos de Docência", value: "15+" },
];

const testimonials = [
  {
    name: "Mariana Silva",
    text: "A metodologia de exatas do NotaOn mudou meu jogo. Consegui a aprovação em Medicina que parecia impossível.",
    tag: "Aprovada UFSC"
  },
  {
    name: "Ricardo Mendes",
    text: "O uso da IA nos simulados me deu a direção exata de onde eu estava errando. Mentoria de alto nível.",
    tag: "Aprovado OAB"
  }
];

export default function SocialProof() {
  return (
    <section className="py-32 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* MÉTRICAS DE IMPACTO */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-32">
          {stats.map((stat, i) => (
            <div key={i} className="text-center md:text-left">
              <span className="block text-5xl md:text-7xl font-black text-emerald-400 tracking-tighter mb-2 italic">
                {stat.value}
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-slate-400 font-bold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* DEPOIMENTOS SELECIONADOS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-10 rounded-3xl relative group hover:bg-white/10 transition-all">
              <div className="absolute -top-4 -left-4 text-6xl text-emerald-500 opacity-20 font-serif">“</div>
              <p className="text-xl md:text-2xl font-light leading-relaxed mb-10 italic text-slate-300">
                {t.text}
              </p>
              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-black uppercase tracking-tighter text-white">{t.name}</h4>
                  <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">{t.tag}</span>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-emerald-500 text-xs">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA FINAL DE CONFIANÇA */}
        <div className="mt-32 text-center border-t border-white/5 pt-20">
          <p className="text-slate-500 uppercase tracking-[0.6em] text-[10px] mb-8 font-bold">
            Metodologia Validada pela BrasUX
          </p>
          <div className="flex justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all">
            <span className="text-sm font-black italic uppercase tracking-tighter">NotaOn_Education</span>
            <span className="text-sm font-black italic uppercase tracking-tighter">SimulAI_System</span>
            <span className="text-sm font-black italic uppercase tracking-tighter">Neimerk_Analytics</span>
          </div>
        </div>

      </div>
    </section>
  );
}