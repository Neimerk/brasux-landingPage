/* eslint-disable @next/next/no-img-element */
// src/components/templates/ecommerce/ProductGrid.tsx
import ButtonWpp from "../shared/ButtonWpp";

const produtosExemplo = [
  { id: 1, nome: "Produto Premium A", preco: "R$ 199,00", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
  { id: 2, nome: "Combo Exclusive B", preco: "R$ 350,00", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
  { id: 3, nome: "Acessório Tech C", preco: "R$ 89,00", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d" },
];

export default function ProductGrid() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-bold mb-12 text-gray-900">Destaques do Catálogo</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {produtosExemplo.map((prod) => (
            <div key={prod.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 flex flex-col">
              <div className="aspect-square bg-gray-200 overflow-hidden">
                <img src={prod.image} alt={prod.nome} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col grow">
                <h4 className="text-lg font-bold text-gray-900 mb-2">{prod.nome}</h4>
                <p className="text-2xl font-black text-indigo-600 mb-6">{prod.preco}</p>
                
                <ButtonWpp 
                  phone="5548999999999" 
                  message={`Olá! Gostaria de comprar o item: ${prod.nome}. Ainda está disponível?`} 
                  label="Comprar via WhatsApp"
                  className="bg-[#25D366] text-white text-sm py-3 px-4 w-full justify-center mt-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}