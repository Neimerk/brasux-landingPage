
export default function LawFooter() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
        {/* Coluna 1: Branding */}
        <div>
          <h4 className="text-white font-serif font-black text-2xl italic uppercase tracking-tighter mb-4">
            BrasUX <span className="text-slate-500">Advocacia</span>
          </h4>
          <p className="text-[10px] uppercase tracking-[0.3em] font-mono text-slate-500 leading-relaxed">
            Estratégia Jurídica Digital & Tradicional.
          </p>
        </div>

        {/* Coluna 2: Dados Legais */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase text-white tracking-widest mb-4">Informações Legais</p>
          <p className="text-sm font-light italic">Responsável Técnico: Dr. Nome do Advogado</p>
          <p className="text-sm font-light italic">OAB/SC: 00.000</p>
          <p className="text-sm font-light italic">CNPJ: 00.000.000/0001-00</p>
        </div>

        {/* Coluna 3: Localização */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase text-white tracking-widest mb-4">Sede Florianópolis</p>
          <p className="text-sm font-light italic leading-relaxed">
            Av. Jornalista Rubens de Arruda Ramos, Centro.<br />
            CEP: 88015-700 | Santa Catarina
          </p>
        </div>
      </div>
      
      {/* Copyright Terminal */}
      <div className="mt-16 pt-8 border-t border-slate-800 text-center">
        <p className="text-[9px] font-mono uppercase tracking-[0.5em] text-slate-600">
          root@brasux:~/legal# tail -f /log/compliance_report.log
        </p>
      </div>
    </footer>
  );
}