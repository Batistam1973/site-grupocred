import { FinalCTA } from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portabilidade de Financiamento | Reduza sua Parcela | GrupoCred",
  description: "Traga o seu financiamento imobiliário para nós e reduza o valor das suas parcelas (taxas menores).",
};

export default function PortabilidadePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Eu tenho custos de cartório na Portabilidade?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Não necessariamente. Quando a nova instituição 'compra' a sua dívida atual, ela se acerta diretamente com o seu banco e averba a transferência no cartório. Na maioria das campanhas de portabilidade bancárias o próprio banco absorve esse custo."
        }
      },
      {
        "@type": "Question",
        "name": "Qual o limite da Portabilidade de Financiamento?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Você pode transferir exatamente o saldo devedor e o prazo restante do financiamento atual. Se você desejar mais crédito (troco financeiro), deverá ser analisada uma portabilidade com refinanciamento."
        }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="bg-white pt-24 pb-16 px-6 border-b border-gray-100">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary tracking-tight">Portabilidade de Financiamento</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Por que pagar caro se os juros desceram? Transfira o seu contrato de banco e economize até dezenas de milhares de reais sem burocracia.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 flex flex-col items-center">
         <div className="prose prose-lg prose-blue max-w-4xl">
            <h2>Por que é importante comparar o seu contrato ativo com as taxas atuais do mercado</h2>
            <p>Milhares de brasileiros que financiaram imóveis há alguns anos seguem pagando juros prefixados na casa dos dois dígitos (11% a 14% ao ano) quando taxas efetivas e mais competitivas foram estabelecidas no semestre correspondente. Se o indexador baixou, a sua hipoteca pode e deve ficar <strong className="text-accent underline text-lg">mais barata</strong>.</p>
            <ul>
               <li>Diferente do que pregam as grandes centrais telefónicas, seu atual relacionamento com seu banco não impede de usufruir da portabilidade para uma concorrência melhor.</li>
               <li>Nossos especialistas mapeiam onde residem os menores CESOS do Brasil.</li>
               <li>Você pode usar a redução de crédito para amortizar e liquidar a sua hipoteca muito mais rápido que nas condições de banco contratuais atuais.</li>
            </ul>

            <h2 className="mt-12">FAQ da Portabilidade</h2>
            <div className="space-y-4 not-prose">
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Eu tenho custos de cartório na Portabilidade?</h4>
                 <p className="text-gray-600">Com nossa intermediação contínua, transferimos e asseguramos campanhas onde a taxa averbatória notarial é absorvida pela operação sistêmica. E os impostos municipais se cancelam automaticamente em refinanciamento bancário simples.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Qual o limite que consigo amortizar?</h4>
                 <p className="text-gray-600">Não existem "limites", você portabiliza a totalidade da sua dívida para as novas taxas de juros, e todo montante adicional pago abate sem nenhuma restrição do principal devedor, conforme a lei SAC brasileira.</p>
              </div>
            </div>
         </div>
      </div>
      <FinalCTA />
    </>
  );
}
