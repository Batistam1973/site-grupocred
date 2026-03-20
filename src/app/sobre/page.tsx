import { FinalCTA } from "@/components/home/FinalCTA";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre a GrupoCred | +20 Anos de Mercado",
  description: "Fundada em 2004, a GrupoCred é uma consultoria de crédito imobiliário que prioriza a independência, segurança jurídica e atendimento humano.",
};

export default function SobrePage() {
  return (
    <>
      <div className="bg-primary text-white py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">A Nossa História</h1>
          <p className="text-xl text-white/80 leading-relaxed">
            Mais de 20 anos construindo confiança e viabilizando o crédito responsável no Espírito Santo.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto space-y-12">
          
          <section className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Quem Somos</h2>
            <p>
              Fundada em Vitória (ES) no ano de 2004, a <strong>GrupoCred</strong> nasceu da necessidade de modernizar e humanizar um mercado altamente burocrático e engessado: o crédito imobiliário. Entendemos que adquirir um novo imóvel é muito mais do que assinar contratos bancários; é sobre a realização de projetos de vida essenciais para famílias e empresas.
            </p>
            <p>
              Ao longo destas duas décadas, crescemos fundamentados na transparência comercial. <strong>Nós não somos um banco</strong>, e isso é o nosso maior diferencial competitivo. Não empurramos taxas padronizadas nem agimos visando metas que prejudiquem o consumidor. Como consultoria financeira autônoma, atuamos lado a lado com o cliente.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-16">
             <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-primary mb-4">Nossa Missão</h3>
                <p>Trazer a melhor solução estrutural para crédito e capital, simplificando processos imobiliários e gerando segurança jurídica e financeira em negociações, sempre por meio da imparcialidade ante as instituições financeiras.</p>
             </div>
             <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-primary mb-4">Nossos Valores</h3>
                <ul className="space-y-2">
                   <li><strong className="text-accent">Imparcialidade:</strong> Seu interesse primeiro.</li>
                   <li><strong className="text-accent">Transparência:</strong> Cartas na mesa, zero juridiquês escondido.</li>
                   <li><strong className="text-accent">Celeridade:</strong> Ferramentas modernas para não perder tempo.</li>
                   <li><strong className="text-accent">Humanidade:</strong> Cada história é tratada com dedicação individual.</li>
                </ul>
             </div>
          </div>

          <section className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed">
            <h2 className="text-3xl font-bold text-primary mb-6">Nossa Metodologia</h2>
            <p>
              Em suma, funcionamos como uma <em>corretora de valores e viabilidades</em>, buscando a todo o tempo os menores indexadores nos maiores conglomerados bancários atuantes (Itaú, Bradesco, Santander, Caixa, Consórcios Independentes). Após aprovar o crédito, nossa equipe de esteira cuida de todo o acompanhamento notarial até à lavratura e registro da compra e alienação.
            </p>
          </section>

        </div>
      </div>

      <FinalCTA />
    </>
  );
}
