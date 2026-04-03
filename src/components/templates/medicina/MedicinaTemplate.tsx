/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import AppointmentFlow from "./AppointmentFlow";
import MedicalServices from "./MedicalServices";
import ButtonWpp from "../shared/ButtonWpp";

export default function MedicinaTemplate({ data }: { data: Produto }) {
  const safety = ["CRM Ativo", "Equipamentos Certificados", "Ambiente Higienizado", "Atendimento em Florianópolis"];

  return (
    <main className="min-h-screen bg-white text-slate-900 font-serif selection:bg-blue-50">
      
      {/* HERO MEDICINA - Foco em Confiança e Acolhimento */}
      <header className="relative py-24 md:py-40 overflow-hidden bg-slate-50/50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-100/20 -skew-x-12 translate-x-1/4 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full border border-blue-200 bg-white text-blue-700 text-[10px] uppercase font-black tracking-[0.2em] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            Unidade Florianópolis: Disponível
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black text-slate-900 mb-8 leading-[0.85] tracking-tighter italic uppercase">
            {data.titulo}
          </h1>
          
          <p className="text-xl md:text-3xl text-slate-500 max-w-3xl mb-12 font-light leading-tight">
            {data.subtitulo} <span className="text-blue-600/80 font-medium italic">Saúde de alta performance</span> com foco no paciente.
          </p>

          <div className="flex flex-wrap gap-6">
             <ButtonWpp 
              phone="5548999999999" 
              message="Olá! Gostaria de agendar uma consulta." 
              label="Agendar via WhatsApp"
              className="bg-blue-600 text-white hover:bg-blue-700 px-10 py-5 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-lg hover:shadow-blue-200"
            />
          </div>
        </div>
      </header>

      {/* SEÇÃO MARQUEE / SAFETY */}
      <div className="bg-slate-900 border-y border-slate-800">
        <Marquee 
          items={safety} 
          speed="slow" 
          className="text-blue-300 py-3 md:py-5" 
        />
      </div>

      {/* COMPONENTE DE SERVIÇOS (Aproveitando sua estrutura) */}
      <MedicalServices />

      {/* FLUXO DE AGENDAMENTO */}
      <AppointmentFlow />

      {/* SEÇÃO DO ESPECIALISTA - O "Rosto" da Confiança */}
      <section className="bg-slate-50 py-32 border-y border-slate-100">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 relative group">
            <div className="absolute -inset-4 bg-blue-600/5 rounded-3xl blur-2xl group-hover:bg-blue-600/10 transition-all duration-700"></div>
            <div className="relative aspect-4/5 bg-white rounded-2xl overflow-hidden shadow-2xl border border-white">
               <img 
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d" 
                alt="Corpo Clínico" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
               />
               <div className="absolute bottom-0 left-0 w-full p-8 bg-linear-to-t from-slate-900/90 to-transparent text-white">
                  <h4 className="text-2xl font-black uppercase tracking-tighter italic">Corpo Clínico Especializado</h4>
                  <p className="text-[10px] uppercase tracking-[0.3em] opacity-70">Excelência em Diagnóstico</p>
               </div>
            </div>
          </div>
          
          <div className="lg:col-span-7">
             <h3 className="text-5xl font-black mb-10 text-slate-900 leading-[0.9] uppercase italic tracking-tighter">
               Tecnologia de Ponta e <br/>
               <span className="text-blue-600">Atendimento Humanizado</span>
             </h3>
             <p className="text-slate-600 text-xl leading-relaxed mb-12 font-light italic">
               Unimos a precisão do diagnóstico avançado com o acolhimento necessário para um tratamento eficaz. Localizados estrategicamente em Florianópolis, oferecemos uma estrutura completa para o seu bem-estar.
             </p>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                <div className="border-l-2 border-blue-600 pl-6 py-2">
                  <span className="block text-3xl font-black text-slate-900">Segurança</span>
                  <span className="text-[10px] uppercase text-slate-400 tracking-[0.2em] font-sans">Protocolos Rigorosos</span>
                </div>
                <div className="border-l-2 border-blue-600 pl-6 py-2">
                  <span className="block text-3xl font-black text-slate-900">Agilidade</span>
                  <span className="text-[10px] uppercase text-slate-400 tracking-[0.2em] font-sans">Exames sem espera</span>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* FOOTER TERMINAL - Assinatura BrasUX */}
      <footer className="py-20 bg-white text-center">
        <div className="container mx-auto px-6">
          <p className="text-slate-300 text-[10px] font-mono uppercase tracking-[0.5em] mb-4">
             root@brasux:~/medicina# service --status:active
          </p>
          <div className="w-12 h-px bg-slate-100 mx-auto mb-8"></div>
          <p className="text-slate-400 text-[9px] uppercase tracking-[0.3em] font-sans font-bold">
            © 2026 BRASUX_MED • FLORIANÓPOLIS • SC
          </p>
        </div>
      </footer>
    </main>
  );
}