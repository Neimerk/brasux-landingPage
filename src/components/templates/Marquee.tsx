'use client' // Define como Client Component para permitir animações e estilos dinâmicos

interface MarqueeProps {
  items: string[];
  speed?: 'normal' | 'fast' | 'slow';
  className?: string;
}

export default function Marquee({ items, speed = 'normal', className = "" }: MarqueeProps) {
  // Calculamos a duração baseada na prop speed
  const duration = speed === 'fast' ? '15s' : speed === 'slow' ? '50s' : '30s';

  // Duplicamos os itens para criar o efeito de loop infinito sem saltos
  const displayItems = [...items, ...items];

  return (
    <div className={`relative flex overflow-hidden select-none w-full ${className}`}>
      <div 
        className="flex shrink-0 items-center whitespace-nowrap min-w-full"
        style={{
          // Injetamos a animação via CSS inline para garantir que funcione
          animation: `marquee-animation ${duration} linear infinite`,
          display: 'flex',
          width: 'max-content'
        }}
      >
        {displayItems.map((item, index) => (
          <span 
            key={index} 
            className="mx-4 md:mx-10 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] text-blue-400"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Injeção global dos keyframes compatível com Client Components */}
      <style>{`
        @keyframes marquee-animation {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}