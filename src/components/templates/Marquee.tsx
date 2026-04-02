interface MarqueeProps {
  items: string[];
  speed?: 'normal' | 'fast' | 'slow';
  className?: string;
}

export default function Marquee({ items, speed = 'normal', className = "" }: MarqueeProps) {
  const speedMap = {
    fast: 'animate-marquee-fast',
    normal: 'animate-marquee',
    slow: 'animate-marquee-slow'
  };

  const animationClass = speedMap[speed];

  return (
    <div 
      className={`relative w-full overflow-hidden whitespace-nowrap border-y border-black/5 flex items-center bg-transparent ${className}`}
      aria-hidden="true"
    >
      {/* Renderizamos o container de animação duas vezes para o loop contínuo.
         Dentro de cada container, triplicamos os itens para cobrir telas 4K/Ultrawide.
      */}
      {[1, 2].map((i) => (
        <div key={i} className={`flex items-center min-w-full shrink-0 ${animationClass} py-4 md:py-8`}>
          {[...items, ...items, ...items].map((item, index) => (
            <span 
              key={`${i}-${index}`} 
              className="mx-6 md:mx-12 text-xl md:text-5xl font-black uppercase tracking-tighter opacity-30 select-none transition-opacity hover:opacity-100"
            >
              {item}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}