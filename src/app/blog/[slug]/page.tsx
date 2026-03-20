import { FinalCTA } from "@/components/home/FinalCTA";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Artigo ${slug.replace(/-/g, " ")} | GrupoCred`,
    description: "Leia mais sobre consultoria de crédito neste artigo exclusivo no blog da GrupoCred.",
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": slug.replace(/-/g, " "),
    "datePublished": "2024-03-12T08:00:00+08:00",
    "dateModified": "2024-03-12T09:20:00+08:00",
    "author": [{
        "@type": "Organization",
        "name": "GrupoCred",
        "url": "https://grupocred.com.br"
      }]
  };
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="bg-white pt-16 pb-24 border-b border-gray-100">
        {/* Header content */}
        <div className="container mx-auto px-6 max-w-3xl">
          <Link href="/blog" className="inline-flex items-center text-sm font-bold text-gray-500 hover:text-accent transition-colors mb-12 group">
             <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> Voltar para todos os artigos
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm font-bold tracking-wide uppercase mb-6">
            <span className="bg-primary/5 text-primary border border-primary/10 px-4 py-1.5 rounded-full">Artigo Destacado</span>
            <span className="text-accent">12 Mar 2024</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight leading-tight mb-8 capitalize">
            {slug.replace(/-/g, " ")}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-16">
            Neste guia completo, desmistificamos o processo de aprovação de crédito e explicamos os bastidores das instituições financeiras para que você tenha mais segurança antes de assinar.
          </p>
        </div>

        {/* Hero Image */}
        <div className="container mx-auto px-6 max-w-5xl mb-16 relative">
          <div className="aspect-[21/9] md:aspect-[21/7] bg-gray-50 rounded-3xl w-full flex items-center justify-center border border-gray-100 overflow-hidden relative shadow-sm">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554469295-bb04f05cd19a?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 grayscale"></div>
             <span className="text-gray-400 font-bold tracking-widest uppercase z-10">Capa do Artigo</span>
          </div>
          
          {/* Table of Contents Floating Desktop */}
          <div className="hidden xl:block absolute top-12 -left-56 w-48">
             <div className="sticky top-32 pl-4 border-l-2 border-gray-100">
                <h4 className="font-bold text-primary text-xs uppercase tracking-widest mb-6">Neste artigo</h4>
                <ul className="space-y-4 text-sm text-gray-500 font-medium">
                   <li className="text-accent underline underline-offset-4 cursor-pointer">A Simulação Inicial</li>
                   <li className="hover:text-primary cursor-pointer transition-colors">Análise de Crédito Fixa</li>
                   <li className="hover:text-primary cursor-pointer transition-colors">Avaliação do Imóvel Prático</li>
                   <li className="hover:text-primary cursor-pointer transition-colors">Assinatura no Cartório</li>
                </ul>
             </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="container mx-auto px-6 max-w-3xl prose prose-lg prose-blue">
          <p>Muitas pessoas sonham em ter a casa própria, mas congelam diante da burocracia do financiamento imobiliário. O histórico dos bancos tradicionais no Brasil nos condicionou a pensar que o processo tem que ser arrastado. Mas com uma <strong>assessoria técnica e imparcial</strong> a seu favor, tudo muda de figura.</p>
          
          <h2 className="text-3xl font-bold text-primary mt-14 mb-8 tracking-tight">A Simulação (O que você precisa saber)</h2>
          <p>O primeiro passo prático de toda jornada imobiliária deve ser descobrir qual o seu <strong className="text-primary">verdadeiro poder de compra</strong>. A etapa de elaboração do perfil de crédito permite saber o limite que o mercado aprova de verdade, não apenas em um simulador online genérico, e como a sua renda comprovada será amortizada.</p>
          
          <div className="bg-gradient-to-br from-primary/5 to-transparent p-8 rounded-2xl my-10 border-l-4 border-accent shadow-sm">
             <h4 className="text-lg font-bold text-primary mb-3 mt-0 flex items-center gap-2">
                <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                O Alerta do Especialista
             </h4>
             <p className="m-0 text-gray-700 font-medium leading-relaxed">Nunca assine nenhum contrato de promessa de compra e venda sem antes ter o seu financiamento "aprovado no sistema". As multas rescisórias dos contratos imobiliários costumam girar na faixa de 10% a 20% do bem.</p>
          </div>

          <h2 className="text-3xl font-bold text-primary mt-14 mb-8 tracking-tight">Avaliação de Crédito Final</h2>
          <p>Após a comprovação da viabilidade, a equipe submete todas as documentações criptografadas aos canais seguros. Numa análise bem instruída, instituições dão resposta entre <strong className="text-primary font-bold">24 a 48 horas</strong> úteis.</p>

          <h3 className="text-2xl font-bold text-primary mt-16 mb-6">FAQ do Tema</h3>
          
          <div className="space-y-4 mt-8 not-prose">
             <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 px-8">
               <h4 className="font-bold text-primary mb-3 text-lg">Qualquer imóvel pode ser financiado?</h4>
               <p className="text-gray-600 leading-relaxed font-medium">Não. O imóvel precisa ter seu Habite-se averbado na matrícula (em regra geral), não sofrer embargo judicial e ser passível de seguro estrutural pelas seguradoras da CAIXA ou bancárias.</p>
             </div>
             <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 px-8">
               <h4 className="font-bold text-primary mb-3 text-lg">A taxa do contrato é fixa para sempre?</h4>
               <p className="text-gray-600 leading-relaxed font-medium">Depende da modalidade elegida. Modelos prefixados têm taxa travada. Modelos baseados na TR + Taxa, variam de acordo com a TR, que historicamente é muito amena, mas a taxa principal contratual é imutável em seu benefício.</p>
             </div>
          </div>
        </div>
      </article>

      <section className="py-20 bg-gray-50 relative overflow-hidden">
         <div className="absolute -top-40 pl-40 w-full flex justify-center z-0 opacity-[0.03] pointer-events-none">
           <div className="w-[800px] h-[800px] rounded-full border-[100px] border-primary"></div>
         </div>
         <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
            <h3 className="text-3xl font-bold text-primary mb-6 tracking-tight">Achou o conteúdo útil e quer começar?</h3>
            <p className="text-xl text-gray-600 mb-10">Converse conosco e faça agora a simulação grátis do seu financiamento.</p>
            <Link href="/contato" className="inline-flex items-center justify-center font-bold rounded-xl bg-accent text-white hover:bg-[#0598a4] hover:shadow-lg hover:-translate-y-1 px-10 py-5 transition-all duration-300 text-lg">
              Falar com Consultoria Gratuitamente
            </Link>
         </div>
      </section>
    </>
  );
}
