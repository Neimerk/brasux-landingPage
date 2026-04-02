// src/data/produtos.ts
export interface Produto {
  id: string;
  titulo: string;
  subtitulo: string;
  bgClass: string;
  accentColor: string;
  layoutType: 'clean' | 'dark' | 'corporate' | 'creative';
}

export const produtos: Produto[] = [
  {
    id: 'advocacia',
    titulo: 'Advocacia Especializada',
    subtitulo: 'Design sóbrio e focado em autoridade e confiança.',
    bgClass: 'bg-slate-50',
    accentColor: 'bg-slate-900',
    layoutType: 'corporate'
  },
  {
    id: 'medicina',
    titulo: 'Médico',
    subtitulo: 'Ambiente clean, focado em saúde, bem-estar e agendamentos.',
    bgClass: 'bg-blue-50',
    accentColor: 'bg-blue-600',
    layoutType: 'clean'
  },
  {
    id: 'dentista',
    titulo: 'Dentista',
    subtitulo: 'Ambiente acolhedor, focado em saúde bucal e tratamentos estéticos.',
    bgClass: 'bg-green-50',
    accentColor: 'bg-green-600',
    layoutType: 'clean'
  },
  {
    id: 'engenharia',
    titulo: 'Engenharia e Projetos',
    subtitulo: 'Estética técnica, precisa e voltada para resultados robustos.',
    bgClass: 'bg-orange-50',
    accentColor: 'bg-orange-600',
    layoutType: 'corporate'
  },
  {
    id: 'arquitetura',
    titulo: 'Arquitetura Moderna',
    subtitulo: 'Minimalismo visual com foco total em portfólio e estética.',
    bgClass: 'bg-zinc-100',
    accentColor: 'bg-stone-800',
    layoutType: 'creative'
  },
  {
    id: 'eletricista',
    titulo: 'Eletricista',
    subtitulo: 'Design funcional e profissional, focado em serviço e confiabilidade.',
    bgClass: 'bg-yellow-50',
    accentColor: 'bg-yellow-600',
    layoutType: 'clean'
  },
  {
    id: 'software',
    titulo: 'Software Developer',
    subtitulo: 'Dark mode nativo com foco em tecnologia e inovação.',
    bgClass: 'bg-gray-900',
    accentColor: 'bg-indigo-500',
    layoutType: 'dark'
  },
  {
    id: 'professor',
    titulo: 'Professor de Ensino',
    subtitulo: 'Ambiente acadêmico, focado em conhecimento e aprendizado.',
    bgClass: 'bg-purple-50',
    accentColor: 'bg-purple-600',
    layoutType: 'corporate'
  },
  {
    id: 'ecommerce',
    titulo: 'E-commerce',
    subtitulo: 'Design moderno e funcional, focado em conversão e experiência do usuário.',
    bgClass: 'bg-pink-50',
    accentColor: 'bg-pink-600',
    layoutType: 'creative'
  },
  {
    id: 'instituto',
    titulo: 'Instituto Social',
    subtitulo: 'Impacto social e humanitário focado em transformação e transparência.',
    bgClass: 'bg-[#FFFBF5]',
    accentColor: 'bg-orange-700',
    layoutType: 'clean'
  },
  {
    id: 'musico',
    titulo: 'Músico & Produtor',
    subtitulo: 'Acoustic vibe, performance imersiva e conexão direta com fãs.',
    bgClass: 'bg-black',
    accentColor: 'bg-purple-600',
    layoutType: 'dark'
  },
  {
    id: 'artista',
    titulo: 'Artista Visual',
    subtitulo: 'Galeria minimalista onde a obra é a protagonista do espaço.',
    bgClass: 'bg-white',
    accentColor: 'bg-black',
    layoutType: 'creative'
  }
];