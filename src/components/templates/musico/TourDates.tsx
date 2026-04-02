import ButtonWpp from "../shared/ButtonWpp";

const shows = [
  { data: "10 JUN", cidade: "Lisboa, PT", local: "Coliseu dos Recreios" },
  { data: "14 JUN", cidade: "Madrid, ES", local: "La Riviera" },
  { data: "18 JUN", cidade: "Paris, FR", local: "Le Trianon" },
  { data: "22 JUN", cidade: "Berlim, DE", local: "Lido" }
];

export default function TourDates() {
  return (
    <section className="bg-zinc-950 py-20 border-y border-white/5">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl font-black uppercase tracking-widest mb-12 text-purple-500">Agenda / Europa 2026</h3>
        <div className="space-y-4">
          {shows.map((show, idx) => (
            <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/5 hover:bg-white/10 transition-colors rounded-lg group">
              <div className="flex gap-8 items-center mb-4 md:mb-0">
                <span className="text-2xl font-black text-gray-500 group-hover:text-white transition-colors">{show.data}</span>
                <div>
                  <h4 className="text-xl font-bold uppercase">{show.cidade}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{show.local}</p>
                </div>
              </div>
              <ButtonWpp 
                phone="5548999999999" 
                message={`Olá! Tenho interesse em ingressos para o show em ${show.cidade}.`} 
                label="Ingressos"
                className="bg-transparent border border-white/20 text-xs py-2 px-6 hover:bg-white hover:text-black shadow-none"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}