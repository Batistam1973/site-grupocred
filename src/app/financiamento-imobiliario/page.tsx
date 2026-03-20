import { FinalCTA } from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financiamento Imobiliário Descomplicado e Seguro | GrupoCred",
  description: "Ajudamos você a comprar o seu imóvel novo ou usado comparando as melhores taxas do mercado de financiamento imobiliário no Brasil.",
};

export default function FinanciamentoPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Qual é a entrada mínima para um financiamento imobiliário?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A maioria dos bancos exige uma entrada mínima de 20% do valor do imóvel. Algumas campanhas específicas da Caixa Econômica, atreladas a programas habitacionais, podem exigir 10% dependendo da composição de renda e uso do FGTS."
        }
      },
      {
        "@type": "Question",
        "name": "Posso usar meu FGTS para reduzir a dívida?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sim! Você pode utilizar o saldo do seu FGTS tanto na entrada (para diminuir o valor a ser financiado) quanto a cada 2 anos para amortizar o saldo devedor de imóveis dentro do Sistema Financeiro da Habitação (SFH)."
        }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="bg-white pt-24 pb-16 px-6 border-b border-gray-100">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary tracking-tight">Financiamento Imobiliário</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Da simulação inicial até a entrega das chaves: as melhores taxas do mercado com zero burocracia para você.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 flex flex-col items-center">
         <div className="prose prose-lg prose-blue max-w-4xl">
            <h2>Por que Financiar conosco?</h2>
            <p>Se você já tentou aprovar um crédito diretamente no seu banco, sabe que a jornada é cansativa. Muitas vezes as taxas são fixadas sem margem para negociação e a exigência de produtos secundários (como seguros altíssimos e títulos de capitalização) encarece a parcela.</p>
            <ul>
               <li><strong>Comparamos todos os bancos</strong>: Analisamos 100% das opções disponíveis no mercado no seu perfil de crédito.</li>
               <li><strong>Condições reais</strong>: Apresentamos à você a Custo Efetivo Total (CET) real.</li>
               <li><strong>Assessoria em toda a jornada</strong>: Preparamos a sua pasta de documentos e fazemos o despachante perante o banco.</li>
            </ul>

            <h2 className="mt-12">Dúvidas Frequentes sobre Financiamento</h2>
            <div className="space-y-4 not-prose">
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Qual é a entrada mínima para um financiamento imobiliário?</h4>
                 <p className="text-gray-600">A maioria dos bancos exige uma entrada mínima de 20% do valor do imóvel. Algumas campanhas específicas da Caixa Econômica podem requerer menos dependendo da renda e uso do FGTS.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Posso usar meu FGTS para reduzir a dívida?</h4>
                 <p className="text-gray-600">Sim! Você pode utilizar o saldo do seu FGTS tanto na entrada quanto no decorrer do contrato vigente para abater o saldo devedor principal.</p>
              </div>
            </div>
         </div>
      </div>
      <FinalCTA />
    </>
  );
}
