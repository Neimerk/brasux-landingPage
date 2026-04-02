import ButtonWpp from "../shared/ButtonWpp";

const etapas = [
  { id: "01", label: "Triagem Inicial", desc: "Informe seus sintomas ou necessidade." },
  { id: "02", label: "Agenda Disponível", desc: "Consultamos os horários do especialista." },
  { id: "03", label: "Confirmação", desc: "Receba o preparo do exame via WhatsApp." },
];

export default function AppointmentFlow() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-3xl font-black text-slate-900 mb-12 uppercase italic tracking-tighter">Como Agendar</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {etapas.map((etapa) => (
            <div key={etapa.id} className="p-8 bg-white rounded-xl shadow-sm border border-slate-100">
              <span className="text-blue-600 font-mono font-black text-xl mb-4 block tracking-widest">{etapa.id}</span>
              <h4 className="text-lg font-bold text-slate-800 mb-2">{etapa.label}</h4>
              <p className="text-slate-500 text-sm">{etapa.desc}</p>
            </div>
          ))}
        </div>
        <ButtonWpp 
          phone="5548999999999" 
          message="Olá! Desejo agendar uma consulta médica. Quais os próximos horários?" 
          label="Agendar via WhatsApp"
          className="bg-blue-600 text-white hover:bg-blue-700"
        />
      </div>
    </section>
  );
}