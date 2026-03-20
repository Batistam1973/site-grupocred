import { FinalCTA } from "@/components/home/FinalCTA";
export function FAQ() {
  const faqs = [
    {
      q: "Qual a diferença entre a GrupoCred e o banco?",
      a: "O banco oferece unicamente seus produtos e taxas daquela instituição específica. Nós somos uma consultoria que trabalha por você: buscamos as condições de mercado em todas as instituições e defendemos a aprovação com o menor custo final e melhor prazo, de forma neutra."
    },
    {
      q: "A consultoria é gratuita mesmo?",
      a: "Sim! Os nossos serviços de consultoria têm custo zero para você. A nossa remuneração decorre do repasse que a instituição financeira faz para nós no momento da efetivação do financiamento. Funciona igual a um prestador de serviços e de registro no mercado."
    },
    {
      q: "Vocês atendem apenas Vitória e Vila Velha?",
      a: "Nossa sede fica na Grande Vitória onde prestamos atendimento presencial e somos pioneiros. No entanto, por termos um formato digital estruturado e seguro, atendemos também a clientes para financiamento de imóveis em qualquer estado do Brasil."
    },
    {
      q: "O processo todo demora quanto tempo na média?",
      a: "As etapas são progressivas: a pré-aprovação do crédito costuma levar de 24 a 48 horas. Após a entrega final e aprovação do projeto/imóvel escolhido, a duração integral do processo normalmente é concluída em um ciclo de 20 a no máximo a 40 dias no sistema financeiro."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <section className="py-24 bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary tracking-tight">Dúvidas Frequentes</h2>
          <p className="text-lg text-gray-600">Perguntas comuns sobre a aprovação e andamento do crédito.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group bg-white rounded-2xl shadow-sm border border-gray-100 open:border-accent/40 open:shadow-md transition-all duration-300 [&_summary::-webkit-details-marker]:hidden overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer font-bold text-lg text-primary outline-none p-6">
                <span className="pr-6">{faq.q}</span>
                <span className="transition-transform duration-300 group-open:rotate-180 text-accent bg-accent/10 p-2 rounded-full flex-shrink-0">
                  <svg fill="none" height="20" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-gray-600 leading-relaxed font-medium">
                <div className="border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
