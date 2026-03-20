import { FinalCTA } from "@/components/home/FinalCTA";
import { FAQ } from "@/components/home/FAQ";
import type { Metadata } from "next";
import { Building2, TrendingUp, Handshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Especialistas em Crédito Imobiliário Vitória e Vila Velha",
  description: "Consultoria completa em crédito imobiliário. Compare taxas de bancos, utilize home equity ou faça a portabilidade com nossa equipe no ES.",
};

export default function CreditoImobiliarioPage() {
  return (
    <>
      <div className="bg-primary text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <span className="text-accent font-bold uppercase tracking-wider mb-4 block">Página Principal</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Especialistas em Crédito Imobiliário</h1>
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Soluções completas e imparciais para você comprar, reformar ou rentabilizar o seu imóvel com as menores taxas do mercado imobiliário brasileiro.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-lg text-gray-700 leading-relaxed space-y-8">
          <p>
            O <strong>crédito imobiliário</strong> é o motor que impulsiona a maioria das transações imobiliárias no mundo. No Brasil, embora existam linhas de crédito muito atrativas subsidiadas por recursos do FGTS e da Poupança (SBPE), o processo bancário costuma ser extremamente rigoroso e, por vezes, confuso para o cliente final.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
               <Building2 className="w-12 h-12 text-accent mb-4" />
               <h3 className="font-bold text-primary text-xl mb-3">Imóveis Novos ou Usados</h3>
               <p className="text-sm">Financiamento estruturado para apartamentos e casas em qualquer estado.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
               <TrendingUp className="w-12 h-12 text-accent mb-4" />
               <h3 className="font-bold text-primary text-xl mb-3">Home Equity</h3>
               <p className="text-sm">Capital de giro robusto com juros até 70% menores usando seu imóvel de garantia.</p>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col items-center text-center">
               <Handshake className="w-12 h-12 text-accent mb-4" />
               <h3 className="font-bold text-primary text-xl mb-3">Portabilidade</h3>
               <p className="text-sm">Transferimos a sua dívida cara para um banco com juros baixíssimos.</p>
            </div>
          </div>
          <p>
            É por isso que a <strong>GrupoCred</strong> atua como sua parceira técnica. Realizamos uma varredura completa pelas matrizes de crédito das maiores instituições (como Caixa, Itaú, Bradesco e Santander) para entregar não apenas a aprovação, mas o parecer jurídico completo para a sua segurança patrimonial.
          </p>
        </div>
      </div>

      <FAQ />
      <FinalCTA />
    </>
  );
}
