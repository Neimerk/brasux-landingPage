/* eslint-disable @next/next/no-img-element */
import { Produto } from "@/data/produtos";
import Marquee from "../Marquee";
import ButtonWpp from "../shared/ButtonWpp";

export default function InstitutoTemplate({ data }: { data: Produto }) {
  const values = ["Transparência", "Impacto Social", "Pesquisa & Desenvolvimento", "Inovação"];

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-100 overflow-x-hidden">
      
      {/* 1. HERO EXPANDIDO */}
      <header className="relative py-24 md:py-48 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="absolute inset-0 opacity-40 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-200/50 -skew-x-12 translate-x-1/4"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-8">
            <span className="text-[10px] uppercase tracking-[0.6em] text-slate-400 font-bold mb-8 block">Entidade Institucional de Tecnologia</span>
            <h1 className="text-6xl md:text-[10rem] font-black text-slate-900 mb-8 leading-[0.8] tracking-tighter uppercase italic">
              {data.titulo}
            </h1>
            <p className="text-xl md:text-3xl text-slate-500 max-w-2xl mb-12 font-light leading-relaxed">
              {data.subtitulo}. Promovendo o desenvolvimento através da curadoria e inteligência aplicada pela **BrasUX**.
            </p>
            <ButtonWpp 
              phone="5548999999999" 
              message="Olá! Gostaria de informações sobre parcerias e projetos do instituto." 
              label="Relações Institucionais"
              className="bg-slate-900 text-white hover:bg-slate-800 rounded-none px-12 py-6 text-xs uppercase tracking-widest font-bold shadow-2xl"
            />
          </div>
          <div className="lg:col-span-4 hidden lg:block">
             <div className="aspect-3/4 bg-slate-200 rounded-2xl overflow-hidden grayscale contrast-125">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978" alt="Liderança" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </header>

      <Marquee items={values} speed="slow" className="bg-white text-slate-300 py-8 border-b border-slate-100 font-bold uppercase text-[10px] tracking-[0.8em]" />

      {/* 2. PROJETOS ATIVOS (Grid de Imagens) */}
      <section className="py-32 container mx-auto px-6">
        <h2 className="text-xs uppercase tracking-[0.5em] text-slate-400 mb-16 text-center">Iniciativas em Curso</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3", title: "NotaOn Educação", desc: "Plataforma de IA voltada para o alto rendimento acadêmico." },
            { img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b", title: "BrasUX Labs", desc: "Pesquisa avançada em interfaces e desenvolvimento de sistemas." },
            { img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa", title: "SimulAI OAB", desc: "Ecossistema de simulados inteligentes para carreiras jurídicas." }
          ].map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-video bg-slate-100 overflow-hidden rounded-xl mb-6 grayscale hover:grayscale-0 transition-all duration-700">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <h3 className="text-xl font-black uppercase italic tracking-tighter mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LINHA DO TEMPO / MANIFESTO */}
      <section className="py-32 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-16">
              Nossa <span className="text-slate-500">História</span>
            </h2>
            <div className="space-y-20 border-l border-slate-800 pl-10 ml-4">
              <div className="relative">
                <div className="absolute -left-13.25 top-2 w-6 h-6 bg-slate-900 border-4 border-slate-700 rounded-full"></div>
                <span className="font-mono text-slate-500 text-sm mb-2 block tracking-[0.3em]">2024 — FUNDAÇÃO</span>
                <p className="text-2xl font-light text-slate-300">Início das operações focadas em soluções tecnológicas integradas e educação.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-13.25 top-2 w-6 h-6 bg-slate-900 border-4 border-slate-700 rounded-full"></div>
                <span className="font-mono text-slate-500 text-sm mb-2 block tracking-[0.3em]">2025 — EXPANSÃO</span>
                <p className="text-2xl font-light text-slate-300">Lançamento do ecossistema NotaOn e consolidação da marca BrasUX no mercado de SC.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORPO EDITORIAL / GOVERNANÇA */}
      <section className="py-32 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <h2 className="text-4xl font-black uppercase italic tracking-tighter">Conselho Estratégico</h2>
          <p className="text-slate-400 text-sm uppercase tracking-widest mt-4 md:mt-0">Curadoria técnica e científica</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { name: "Alberto Neimerk", role: "Diretor de Tecnologia" },
            { name: "Frâncis", role: "Sócio-Diretor Estratégico" },
            { name: "Conselho Consultivo", role: "Educação & IA" },
            { name: "Governança", role: "Ética & Compliance" }
          ].map((member, i) => (
            <div key={i} className="border-t border-slate-100 pt-8">
              <h4 className="text-lg font-black uppercase italic tracking-tighter mb-2">{member.name}</h4>
              <p className="text-slate-400 text-xs uppercase tracking-widest font-mono">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQ INSTITUCIONAL */}
      <section className="py-32 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-2xl font-black uppercase tracking-[0.5em] mb-16 text-center text-slate-400">Transparência</h2>
          <div className="space-y-6">
            {[
              { q: "Qual a missão principal do Instituto?", a: "Promover a soberania tecnológica e a democratização do ensino de alto nível através de ferramentas de IA proprietárias." },
              { q: "Como funcionam as parcerias?", a: "O Instituto colabora com empresas e órgãos que buscam inovação em sistemas educacionais e análise de dados complexos." },
              { q: "A entidade possui fins lucrativos?", a: "O Instituto opera como braço institucional da BrasUX, reinvestindo em pesquisa e desenvolvimento de tecnologias abertas para a comunidade." }
            ].map((item, i) => (
              <details key={i} className="group bg-white border border-slate-200 rounded-xl p-6 cursor-pointer hover:shadow-lg transition-all">
                <summary className="list-none flex justify-between items-center font-bold uppercase tracking-tight text-slate-700">
                  {item.q}
                  <span className="text-slate-300 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-slate-500 text-sm font-light leading-relaxed border-t border-slate-100 pt-4">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-24 bg-white text-center">
        <div className="container mx-auto px-6 flex flex-col items-center gap-10">
           <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white font-black italic">B</div>
           <p className="text-slate-300 text-[10px] font-mono uppercase tracking-[0.5em]">
              institute@brasux.org:~/governance# log --finalized
           </p>
           <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-slate-400">
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Terms of Impact</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Contact</a>
           </div>
        </div>
      </footer>
    </main>
  );
}