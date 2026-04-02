
export default function BusinessHours() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="max-w-md">
          <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-4">Atendimento & Emergência</h3>
          <p className="text-slate-500 font-light italic">Localizados estrategicamente em Florianópolis para atender você com agilidade.</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl w-full md:w-auto min-w-75">
          <ul className="space-y-4">
            <li className="flex justify-between border-b border-slate-50 pb-2">
              <span className="font-bold text-xs uppercase opacity-40">Seg - Sex</span>
              <span className="font-mono text-sm">08:00 - 20:00</span>
            </li>
            <li className="flex justify-between border-b border-slate-50 pb-2">
              <span className="font-bold text-xs uppercase opacity-40">Sábados</span>
              <span className="font-mono text-sm">09:00 - 13:00</span>
            </li>
            <li className="flex items-center gap-2 text-emerald-600 font-black text-xs uppercase animate-pulse">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Plantão de Urgência 24h
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}