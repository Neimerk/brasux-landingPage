import ButtonWpp from "../shared/ButtonWpp";

const tratamentos = [
  { title: "Lentes de Resina", desc: "Transformação estética imediata e harmonia facial.", icon: "✨" },
  { title: "Implantes", desc: "Recupere sua função mastigatória com tecnologia suíça.", icon: "🦷" },
  { title: "Invisalign", desc: "Alinhamento invisível com o máximo de conforto.", icon: "💎" },
  { title: "Clareamento", desc: "Remoção de manchas e brilho natural para o seu sorriso.", icon: "⚪" },
];

export default function TreatmentGrid() {
  return (
    <section className="py-20 bg-emerald-50/30">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-12 uppercase italic tracking-tighter text-center">Especialidades</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tratamentos.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-4xl border border-emerald-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{t.icon}</div>
              <h4 className="text-xl font-bold text-slate-800 mb-3 leading-tight">{t.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 font-light grow">{t.desc}</p>
              <ButtonWpp 
                phone="5548999999999" 
                message={`Olá! Quero saber mais sobre ${t.title}.`} 
                label="Saiba mais"
                className="bg-emerald-100 text-emerald-700 text-[10px] py-2 px-4 shadow-none hover:bg-emerald-500 hover:text-white justify-center"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}