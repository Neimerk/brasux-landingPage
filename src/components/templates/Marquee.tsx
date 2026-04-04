'use client' 

interface MarqueeProps {
  items: string[];
  speed?: 'normal' | 'fast' | 'slow';
  className?: string;
}

export default function Marquee({ items, speed = 'normal', className = "" }: MarqueeProps) {
  const duration = speed === 'fast' ? '15s' : speed === 'slow' ? '50s' : '30s';
  const displayItems = [...items, ...items];

  return (
    <div className={`relative flex overflow-hidden select-none w-full ${className}`}>
      <div 
        className="flex shrink-0 items-center whitespace-nowrap min-w-full"
        style={{
          animation: `marquee-animation ${duration} linear infinite`,
          display: 'flex',
          width: 'max-content'
        }}
      >
        {displayItems.map((item, index) => (
          <span 
            key={index} 
            // REMOVEMOS: text-[10px], md:text-[11px] e tracking-[0.3em] daqui
            // MANTEMOS: Apenas margens e o que é estrutural do item
            className="mx-6 md:mx-12 flex items-center"
          >
            {item}
            {/* Adicionei um separador sutil para organizar melhor visualmente */}
            <span className="ml-12 md:ml-24 opacity-20 text-blue-300">•</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee-animation {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}