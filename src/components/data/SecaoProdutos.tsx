// src/components/data/SecaoProdutos.tsx
import { produtos } from '@/data/produtos';

export default function SecaoProdutos() { // Removido caracteres especiais
  return (
    <div className="bg-white p-10 rounded-3xl border border-dashed border-gray-300 mt-20">
      <h3 className="text-xl font-bold mb-6 text-center text-gray-400">
        Preview da Base de Dados BrasUX
      </h3>
      <div className="flex flex-wrap gap-4 justify-center">
        {produtos.map(p => (
          <span key={p.id} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-600">
            {p.titulo}
          </span>
        ))}
      </div>
    </div>
  );
}