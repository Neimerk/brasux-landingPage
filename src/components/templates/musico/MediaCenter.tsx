export default function MediaCenter() {
  return (
    <section className="container mx-auto px-6 py-20 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
      <div className="md:col-span-7">
        <h3 className="text-3xl md:text-6xl font-black uppercase italic mb-8 tracking-tighter">O Som da BrasUX</h3>
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          Uma mistura de raízes brasileiras com produção moderna. Cada nota é pensada para criar uma experiência imersiva, unindo o violão clássico a texturas eletrônicas sutis.
        </p>
        
        {/* Spotify Embed - Substitua o ID pelo real da banda */}
        <div className="rounded-xl overflow-hidden bg-zinc-900 border border-white/5">
          <iframe 
            src="https://open.spotify.com/embed/album/1DFv8u3Y7097id3p9v99vH" 
            width="100%" 
            height="152" 
            frameBorder="0" 
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <div className="md:col-span-5 bg-zinc-900 p-8 flex flex-col justify-end aspect-square border-r-4 border-purple-600 relative overflow-hidden group">
         <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-[url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4')] bg-cover"></div>
         <div className="relative z-10">
           <span className="text-xs uppercase tracking-widest opacity-30 mb-2 block">Next Release</span>
           <h4 className="text-2xl font-bold uppercase tracking-tighter italic">&quot;Jeca, mas Joia&quot; (Live Session)</h4>
         </div>
      </div>
    </section>
  );
}