import { FinalCTA } from "@/components/home/FinalCTA";
import { Home, Landmark, ArrowRightLeft, FileCheck } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nossas Soluções em Crédito e Financiamento | GrupoCred",
  description: "Explore nosso portfólio de soluções de crédito imobiliário: financiamento, home equity, portabilidade e regularização capixaba.",
};

export default function ServicosHubPage() {
  const servicos = [
    {
      id: "financiamento-imobiliario",
      title: "Financiamento Imobiliário",
      desc: "Comparamos as melhores taxas do mercado para você adquirir seu imóvel novo ou usado com a menor parcela possível e máxima segurança jurídica.",
      icon: <Home className="w-10 h-10 text-accent" />
    },
    {
      id: "home-equity",
      title: "Home Equity (Garantia de Imóvel)",
      desc: "As menores taxas de crédito usando seu imóvel quitado como garantia. Ideal para alavancar seu negócio ou focar em projetos de grande porte.",
      icon: <Landmark className="w-10 h-10 text-accent" />
    },
    {
      id: "portabilidade",
      title: "Portabilidade de Financiamento",
      desc: "Traga a sua dívida imobiliária atual para nós e reduziremos suas taxas e indexadores de forma expressiva e totalmente burocrática.",
      icon: <ArrowRightLeft className="w-10 h-10 text-accent" />
    },
    {
      id: "regularizacao-de-imoveis",
      title: "Regularização de Imóveis",
      desc: "Assessoria despachante e jurídica completa para desembaraçar matrículas, inventários e documentação exigida pelas financeiras.",
      icon: <FileCheck className="w-10 h-10 text-accent" />
    }
  ];

  return (
    <>
      <div className="bg-primary text-white py-24 px-6 border-b border-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80')] opacity-5 bg-cover bg-center"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Nossas Soluções</h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            Nossa consultoria resolve a engrenagem burocrática dos bancos, entregando apenas o resultado final: o melhor crédito pré-aprovado.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {servicos.map((s) => (
            <Link key={s.id} href={`/${s.id}`} className="group relative bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(10,27,73,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="flex flex-col h-full">
                 <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 text-primary group-hover:bg-primary group-hover:text-white">
                   <div className="transition-colors">{s.icon}</div>
                 </div>
                 <h2 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors">{s.title}</h2>
                 <p className="text-gray-600 leading-relaxed flex-1 mb-8">
                   {s.desc}
                 </p>
                 <span className="inline-flex items-center text-primary font-bold text-sm uppercase tracking-wider group-hover:text-accent transition-colors">
                   Conhecer os Detalhes
                   <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                 </span>
               </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 pb-24 text-center">
         <Link href="/credito-imobiliario" className="inline-block text-gray-500 hover:text-primary font-bold underline underline-offset-4 transition-colors">
           Acesse também nosso guia completo sobre o Pilar do Crédito Imobiliário
         </Link>
      </div>

      <FinalCTA />
    </>
  );
}
