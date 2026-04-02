import ButtonWpp from "../shared/ButtonWpp"; // Subindo um nível para achar a pasta shared

const expertises = [
  { title: "Direito Civil", desc: "Resolução de conflitos, contratos e responsabilidade civil.", icon: "⚖️" },
  { title: "Direito do Trabalho", desc: "Defesa dos direitos do trabalhador e consultoria empresarial.", icon: "💼" },
  { title: "Família e Sucessões", desc: "Inventários, divórcios e planejamento sucessório com discrição.", icon: "🏠" },
  { title: "Direito Digital", desc: "Proteção de dados, LGPD e crimes cibernéticos.", icon: "🛡️" },
];

export default function ExpertiseGrid() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-16 uppercase italic tracking-tighter text-center">
          Áreas de Atuação
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {expertises.map((e, i) => (
            <div key={i} className="bg-white p-10 border-t-4 border-slate-900 shadow-sm hover:shadow-xl transition-all group flex flex-col">
              <div className="text-3xl mb-6">{e.icon}</div>
              <h4 className="text-xl font-bold text-slate-800 mb-4 font-serif leading-tight">{e.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 min-h-[80px] font-light">
                {e.desc}
              </p>
              <div className="mt-auto">
                <ButtonWpp 
                  phone="5548999999999" 
                  message={`Olá! Gostaria de uma consultoria jurídica em ${e.title}.`} 
                  label="Agendar Consulta"
                  className="bg-slate-900 text-white text-[10px] py-3 w-full justify-center rounded-none hover:bg-slate-700"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}