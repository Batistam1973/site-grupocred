import { FinalCTA } from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regularização de Imóveis para Financiamento ES | GrupoCred",
  description: "Cuidamos da burocracia do seu imóvel (inventários, averbações e habite-se) para viabilizar e acelerar seu processo de crédito.",
};

export default function RegularizacaoPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Consigo financiar um imóvel de herança sem inventário?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Não. É imprescindível concluir o processo de inventário e registrar a partilha na matrícula do imóvel para que os herdeiros legais possam transmiti-lo a terceiros em um contrato de financiamento."
        }
      },
      {
        "@type": "Question",
        "name": "Puxadinhos / áreas adicionadas impedem o financiamento?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Muitas vezes sim. Se o avalista notar que a área real do imóvel construída ultrapassa a descrita na matrícula formalmente, os bancos e despachantes solicitam imediatamente a averbação imobiliária."
        }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="bg-white pt-24 pb-16 px-6 border-b border-gray-100">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary tracking-tight">Administração Integrada e Regularização de Imóveis</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            A burocracia capixaba de Cartórios nunca deve frear seus planos. Nossa equipe jurídica resolve trâmites notariais antes negados pelo sistema financeiro tradicional.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 flex flex-col items-center">
         <div className="prose prose-lg prose-blue max-w-4xl">
            <p>Se você tem um cliente ideal e interessado no seu imóvel ou se você visualizou o imóvel de alta arquitetura dos sonhos, nada é mais desanimador do que o embargo do banco financiador pelos famosos <strong>problemas na matrícula e prefeitura</strong>. E é justamente aqui que nossa divisão de inteligência despachante entra em ação focada:</p>
            <ul>
               <li>Habite-se em prefeituras.</li>
               <li>Averbações construtivas e declarativas (INSS de Obra, etc).</li>
               <li>Partilha de Bens e espólios de sucessão hereditários.</li>
               <li>ITBI antecipado e registros estaduais complementares.</li>
            </ul>

            <h2 className="mt-12">Perguntas Comuns em Legalização Cartorária</h2>
            <div className="space-y-4 not-prose">
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Consigo financiar imóvel sem averbação do projeto?</h4>
                 <p className="text-gray-600">Não pelas linhas usuais do Sistema Financeiro Habitacional de moradia, apenas sob escopos restritivos (ex: alienação de terreno base). Toda construção sólida erigida para compor valor residual base deve conter espelho regular na Prefeitura sob o número da matrícula originária averbada devidamente.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Como é orçada a regularização?</h4>
                 <p className="text-gray-600">Isso vai depender das custas processuais em andamento por órgãos competentes que variam segundo decretos no seu município do ES. Em nossos orçamentos isolamos claramente as custas honorárias em função do desfecho resolutivo burocrático, sem repasse de riscos paralelos.</p>
              </div>
            </div>
         </div>
      </div>
      <FinalCTA />
    </>
  );
}
