
export default function LawTerminal() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-800">
          {/* Barra superior do Terminal */}
          <div className="bg-slate-800 px-4 py-3 flex gap-2 border-b border-slate-700">
            <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500/50"></div>
            <span className="text-[10px] text-slate-400 ml-2 font-mono uppercase tracking-widest">brasux_legal_bot — v1.0</span>
          </div>
          
          {/* Conteúdo do Terminal */}
          <div className="p-8 font-mono text-sm space-y-4">
            <p className="text-emerald-400">
              <span className="text-slate-500">➜</span> initial_contact --type=&quot;legal_consultancy&quot;
            </p>
            <p className="text-slate-300">
              [INFO] Analisando jurisdição: Santa Catarina / Florianópolis...
            </p>
            <p className="text-slate-300">
              [INFO] Especialistas disponíveis: Cível, Trabalhista, Digital.
            </p>
            <div className="pt-4 flex flex-col gap-2">
              <p className="text-yellow-200 font-bold uppercase tracking-tighter italic">
                Aguardando entrada do cliente...
              </p>
              <div className="flex items-center gap-2">
                <span className="text-slate-500">_</span>
                <div className="w-2 h-5 bg-emerald-500 animate-pulse"></div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-slate-800">
               <a 
                href="https://wa.me/5548999999999" 
                className="inline-block text-emerald-400 hover:text-white transition-colors underline underline-offset-8"
               >
                 Clique aqui para descriptografar e falar com um advogado.
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}