import { Produto } from '@/data/produtos';
import Marquee from '@/components/templates/Marquee';
import Image from 'next/image';

export default function SoftwareTemplate({ data }: { data: Produto }) {
  // Expandindo a stack para um efeito visual mais rico no Marquee
  const techStack = [
    "Next.js 15", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", 
    "Docker", "Vercel", "Linux Kernel", "Redis", "GraphQL", "AWS", "Python"
  ];

  const features = [
    { 
      title: "Clean Architecture", 
      desc: "Separação de preocupações para manutenção de longo prazo.",
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
      title: "Cloud Native", 
      desc: "Pronto para deploy em containers com escalabilidade horizontal.",
      img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=1000&auto=format&fit=crop" 
    }
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-200 font-mono selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* HERO SECTION */}
      <header className="container mx-auto px-6 py-16 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-[10px] md:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            $ systemctl status brasux.service --active
          </div>
          
          <h1 className="text-4xl md:text-8xl font-black mb-8 bg-linear-to-r from-white via-slate-300 to-slate-600 bg-clip-text text-transparent leading-[0.85] tracking-tighter">
            {data.titulo}
          </h1>
          
          <p className="text-base md:text-xl text-slate-400 max-w-2xl leading-relaxed mb-12">
            {data.subtitulo} <span className="text-indigo-400 italic">Code architecture</span> que escala do MVP ao Global Scale sem gargalos.
          </p>

          <div className="flex flex-col md:flex-row gap-4">
            <button className="bg-white text-slate-950 px-8 py-4 font-bold text-sm uppercase hover:bg-indigo-500 hover:text-white transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Initialize Project
            </button>
            <button className="border border-white/20 px-8 py-4 font-bold text-sm uppercase hover:bg-white/5 transition-all">
              View Source
            </button>
          </div>
        </div>
      </header>

      {/* MARQUEE - Tech Stack */}
      <div className="border-y border-white/5 bg-slate-900/30 backdrop-blur-sm">
        <Marquee 
          items={techStack} 
          speed="normal" 
          className="text-indigo-400/80 py-4" 
        />
      </div>

      {/* SEÇÃO DE CÓDIGO & MÉTRICAS */}
      <section className="container mx-auto px-6 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Terminal Mockup */}
          <div className="group relative">
            <div className="absolute -inset-1 bg-linear-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-[#0d1117] rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="bg-slate-800/50 px-4 py-3 flex gap-2 border-b border-slate-800">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                <span className="text-[10px] text-slate-500 ml-4 font-sans">brasux-deploy.sh</span>
              </div>
              <div className="p-6 md:p-10 space-y-3 text-xs md:text-sm">
                <p className="text-pink-400">const <span className="text-indigo-300">Solution</span> = () ={">"} {"{"}</p>
                <p className="pl-6 text-slate-400">{`// Optimized for Core Web Vitals`}</p>
                <p className="pl-6 text-slate-200">performance.<span className="text-yellow-200">audit</span>(<span className="text-emerald-400">100</span>);</p>
                <p className="pl-6 text-slate-200">security.<span className="text-yellow-200">encrypt</span>(<span className="text-emerald-400">true</span>);</p>
                <p className="pl-6 text-slate-200">seo.<span className="text-yellow-200">boost</span>();</p>
                <p className="text-pink-400">{"}"}</p>
                <p className="text-slate-500 animate-pulse mt-4">_</p>
              </div>
            </div>
          </div>

          {/* Cards de Métricas */}
          <div className="grid grid-cols-1 gap-8">
            {[
              { label: "Lighthouse Score", val: "100/100", color: "text-emerald-400", desc: "Performance máxima garantida." },
              { label: "Server Response", val: "< 40ms", color: "text-indigo-400", desc: "Edge Computing em nível global." },
              { label: "Uptime SLA", val: "99.99%", color: "text-blue-400", desc: "Infraestrutura resiliente e auto-healing." }
            ].map((m, i) => (
              <div key={i} className="group border-l-2 border-slate-800 pl-6 py-2 hover:border-indigo-500 transition-all">
                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500">{m.label}</span>
                <p className={`text-2xl md:text-4xl font-black ${m.color} mb-1`}>{m.val}</p>
                <p className="text-xs text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity italic">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOVA SEÇÃO: VISUAL DEVELOPMENT STACK */}
      <section className="bg-slate-900/20 py-20 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-12">
            {features.map((feature, idx) => (
              <div key={idx} className="flex-1 group">
                <div className="relative h-64 md:h-80 w-full mb-6 overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700">
                  <Image 
                    src={feature.img} 
                    alt={feature.title}
                    fill
                    className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">/ {feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOVA SEÇÃO: OPERATION LOGS */}
      <section className="container mx-auto px-6 py-20">
        <div className="border border-slate-800 bg-slate-950 p-6 rounded-sm">
          <h4 className="text-xs font-bold text-slate-500 mb-6 uppercase tracking-widest border-b border-slate-800 pb-4">Real-time Deployment Logs</h4>
          <div className="space-y-2 text-[10px] md:text-xs text-slate-500 font-mono">
            <p><span className="text-emerald-500">[SUCCESS]</span> Compiled client and server successfully</p>
            <p><span className="text-indigo-500">[INFO]</span> Collecting page data...</p>
            <p><span className="text-indigo-500">[INFO]</span> Generating static pages (SSG)...</p>
            <p><span className="text-yellow-500">[WARN]</span> Large asset detected: hero-bg.png (optimized automatically)</p>
            <p><span className="text-emerald-500">[READY]</span> Production build available at https://brasux.tech</p>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center text-slate-600 text-[10px] italic">
        neimerk@brasux:~$ tail -f /var/log/success.log
      </footer>
    </main>
  );
}