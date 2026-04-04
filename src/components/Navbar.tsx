'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { produtos } from '@/data/produtos';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Trava o scroll do corpo da página quando o menu estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      {/* BARRA SUPERIOR - Z-index alto para ficar sobre tudo */}
      <nav className="fixed top-0 left-0 w-full z-100 bg-slate-950 border-b border-white/10 h-16 flex items-center justify-between px-6">
        {/* LOGO BRASUX COM IMAGEM */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image 
            src="/assets/shared/logo-brasux.png" // Caminho relativo à pasta public
            alt="Logo BrasUX"
            width={158} // Ajuste o tamanho conforme necessário (ex: 48px de largura)
            height={158} // Manter a proporção 1:1
            className="group-hover:rotate-360 transition-transform duration-1500" // Efeito opcional de rotação
          />
        </Link>

        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-white p-2 focus:outline-none z-110 hover:opacity-70 transition-opacity"
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={`h-0.5 w-full bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`h-0.5 w-full bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
            <span className={`h-0.5 w-full bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </nav>

      {/* OVERLAY DO MENU */}
      <div 
        className={`fixed inset-0 z-90 bg-slate-950 transition-all duration-500 flex flex-col ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex-1 overflow-y-auto px-6 pt-24 pb-12">
          <div className="flex flex-col items-center max-w-5xl mx-auto">
            
            <Link 
              href="/" 
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-white text-[10px] md:text-sm uppercase tracking-[0.4em] mb-10 transition-colors border border-white/10 px-6 py-2 rounded-full"
            >
              [ Voltar para Home ]
            </Link>

            <div className="w-12 md:w-16 h-px bg-indigo-500/30 mb-10"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 md:gap-y-8 w-full text-center md:text-left">
              {produtos.map((p) => (
                <Link 
                  key={p.id} 
                  href={`/lp/${p.id}`} 
                  onClick={() => setIsOpen(false)}
                  className="group flex flex-col"
                >
                  {/* text-2xl no mobile garante que "Advocacia Especializada" caiba na tela */}
                  <span className="text-2xl md:text-5xl font-black text-white group-hover:text-indigo-500 transition-all uppercase tracking-tighter leading-tight">
                    {p.titulo}
                  </span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1 opacity-60 md:opacity-0 group-hover:opacity-100 transition-opacity">
                    Visualizar {p.id}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-white/5 w-full text-center">
              <p className="text-slate-600 text-[9px] uppercase tracking-[0.4em]">
                BrasUX © 2025 — Rio de Janeiro, Brasil
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}