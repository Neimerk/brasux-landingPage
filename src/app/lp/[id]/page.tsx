import { produtos } from '@/data/produtos';
import { notFound } from 'next/navigation';

// IMPORTAÇÕES USANDO NAMED EXPORTS
import AdvocaciaTemplate from '@/components/templates/advocacia/AdvocaciaTemplate';
import SoftwareTemplate from '@/components/templates/software/SoftwareTemplate';
import ArquiteturaTemplate from '@/components/templates/arquitetura/ArquiteturaTemplate';
import EngenhariaTemplate from '@/components/templates/engenharia/EngenhariaTemplate';
import EcommerceTemplate from '@/components/templates/ecommerce/EcommerceTemplate';
import MedicinaTemplate from '@/components/templates/medicina/MedicinaTemplate';
import ProfessorTemplate from '@/components/templates/professor/ProfessorTemplate';
import EletricistaTemplate from '@/components/templates/eletricista/EletricistaTemplate';
import OdontologiaTemplate from '@/components/templates/odontologia/OdontologiaTemplate';
import InstitutoSocialTemplate from '@/components/templates/instituto/InstitutoSocialTemplate';
import MusicoTemplate from '@/components/templates/musico/MusicoTemplate';
import ArtistaVisualTemplate from '@/components/templates/artista/ArtistaVisualTemplate';

// SOLUÇÃO PARA O ERRO DE BUILD: Gera as rotas estáticas antecipadamente
export async function generateStaticParams() {
  return produtos.map((produto) => ({
    id: produto.id,
  }));
}

export default async function LandingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = produtos.find((p) => p.id === id);

  if (!data) notFound();

  // MAPEAMENTO DE TEMPLATES
  const templates: Record<string, React.ReactElement> = {
    advocacia: <AdvocaciaTemplate data={data} />,
    software: <SoftwareTemplate data={data} />,
    arquitetura: <ArquiteturaTemplate data={data} />,
    engenharia: <EngenhariaTemplate data={data} />,
    ecommerce: <EcommerceTemplate data={data} />,
    medicina: <MedicinaTemplate data={data} />,
    professor: <ProfessorTemplate data={data} />,
    eletricista: <EletricistaTemplate data={data} />,
    dentista: <OdontologiaTemplate data={data} />,
    instituto: <InstitutoSocialTemplate data={data} />,
    musico: <MusicoTemplate data={data} />,
    artista: <ArtistaVisualTemplate data={data} />,
  };

  // Mantém a lógica de retorno do template ou o fallback em produção
  if (templates[id]) return templates[id];

  return (
    <main className={`min-h-screen ${data.bgClass} p-20 flex flex-col items-center justify-center`}>
      <h1 className="text-6xl font-black">{data.titulo}</h1>
      <p className="text-xl mt-4 italic text-gray-500">(Em produção...)</p>
    </main>
  );
}