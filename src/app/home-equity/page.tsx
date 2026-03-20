import { FinalCTA } from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home Equity e Empréstimo com Garantia de Imóvel | GrupoCred",
  description: "Precisa de dinheiro com as menores taxas do mercado? Utilize seu imóvel como garantia através do Home Equity e impulsione seus negócios.",
};

export default function HomeEquityPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "O que acontece com o meu imóvel no Home Equity?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Durante o período do contrato, o imóvel fica alienado ao banco, servindo como garantia da dívida. No entanto, você continua sendo o dono e pode morar ou alugar o imóvel normalmente."
        }
      },
      {
        "@type": "Question",
        "name": "Posso vender um imóvel enquanto há financiamento de Home Equity nele?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sim. Você precisará utilizar parte do valor da venda para quitar o saldo devedor restante do Home Equity. Após a quitação, o banco retira a alienação da matrícula permitindo a nova transferência."
        }
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="bg-white pt-24 pb-16 px-6 border-b border-gray-100">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary tracking-tight">Home Equity: O limite da sua casa a seu favor</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Descubra as vantagens do Crédito com Garantia de Imóvel para alavancar sua empresa ou investir em novos projetos pessoais.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24 flex flex-col items-center">
         <div className="prose prose-lg prose-blue max-w-4xl">
            <h2>Capital com taxas extremamente baixas</h2>
            <p>O <strong>Home Equity (Crédito com Garantia de Imóvel - CGI)</strong> é a modalidade de crédito mais inteligente e econômica do mercado. Como o banco passa a ter uma garantia real (um imóvel pronto em seu nome), os riscos de não pagamento desabam, resultando nas <strong className="text-accent underline">menores taxas de juros (chegando perto de 1% a.m.) e os maiores prazos de pagamento (até 240 meses)</strong>.</p>
            <ul>
               <li>Dívidas corporativas e capital de giro.</li>
               <li>Reforma de alto padrão.</li>
               <li>Quitação de dívidas sufocantes (cheque especial / cartão de crédito).</li>
            </ul>

            <h2 className="mt-12">Dúvidas Frequentes sobre CGI</h2>
            <div className="space-y-4 not-prose">
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">O que acontece com o meu imóvel no Home Equity?</h4>
                 <p className="text-gray-600">Durante o contrato, ele é alienado fiduciariamente. Você preserva a posse plena. Pode usá-lo para si mesmo(a) ou locar sem nenhum impedimento, o imóvel é de total domínio do interessado.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                 <h4 className="font-bold text-primary mb-2">Posso vender um imóvel com Home Equity na matrícula?</h4>
                 <p className="text-gray-600">Sim. Durante o processo de venda, parte do dinheiro recebido quitará o banco automaticamente que irá gerar imediata liberação (baixa de alienação) ao novo dono do imóvel.</p>
              </div>
            </div>
         </div>
      </div>
      <FinalCTA />
    </>
  );
}
