/* eslint-disable @next/next/no-img-element */
// src/components/templates/ecommerce/ProductGrid.tsx
import ButtonWpp from "../shared/ButtonWpp";

const produtosExemplo = [
  { id: 1, 
    nome: "Camisa Technology", 
    preco: "R$ 199,00", 
    image: "/assets/ecommerce/camisas.webp" 
  },
  { id: 2, 
    nome: "Bermuda Top", 
    preco: "R$ 350,00", 
    image: "/assets/ecommerce/bermuda.webp" 
  },
  { id: 3, 
    nome: "calça Jeans", 
    preco: "R$ 289,00", 
    image: "/assets/ecommerce/calca.webp" 
  },
  { 
    id: 4, 
    nome: "Tênis Adidas Branco", 
    preco: "R$ 499,00", 
    image: "/assets/ecommerce/tenis1.avif" 
  },
  { 
    id: 5, 
    nome: "Tênis Sea Wave", 
    preco: "R$ 399,00", 
    image: "/assets/ecommerce/tenis2.webp" 
  },
  { 
    id: 6, 
    nome: "Tênis Ollie", 
    preco: "Sob consulta", 
    image: "/assets/ecommerce/tenis3.webp" 
  },
  { 
    id: 7, 
    nome: "Apple Watch SE 3 GPS", 
    preco: "Sob consulta", 
    image: "/assets/ecommerce/relogio.jpg" 
  },
  { 
    id: 8, 
    nome: "Relógio Victorinox Swiss Army", 
    preco: "Sob consulta", 
    image: "/assets/ecommerce/relogio2.webp" 
  },
  { 
    id: 9, 
    nome: "Pochete Crossbody", 
    preco: "Sob consulta", 
    image: "/assets/ecommerce/pochete.webp" 
  },
  { 
    id: 10, 
    nome: "Óculos de Sol Mormaii", 
    preco: "Sob consulta", 
    image: "/assets/ecommerce/oculos1.webp" 
  },
  { 
    id: 11, 
    nome: "Óculos de Sol Mandrake",
    preco: "Sob consulta", 
    image: "/assets/ecommerce/oculos2.avif" 
  },
  { 
    id: 12, 
    nome: "Óculos de Sol Oakley", 
    preco: "Sob consulta", 
    image: "/assets/ecommerce/oculos3.webp" 
  },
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