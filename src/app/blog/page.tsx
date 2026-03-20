import Link from "next/link";
import { FinalCTA } from "@/components/home/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Educação Financeira | GrupoCred",
  description: "Artigos e notícias sobre crédito imobiliário, financiamento e dicas de mercado no Brasil.",
};

const posts = [
  {
    slug: "como-funciona-o-financiamento-imobiliario",
    title: "Como funciona de verdade o financiamento imobiliário?",
    excerpt: "Neste guia completo, desmistificamos o processo de financiamento desde a simulação até a entrega das chaves, explicando o papel dos bancos e dos cartórios.",
    category: "Financiamento Imobiliário",
    date: "12 Mar 2024"
  },
  {
    slug: "o-que-e-home-equity",
    title: "O que é Home Equity e como ele pode ajudar o seu negócio",
    excerpt: "Descubra como o crédito com garantia de imóvel pode fornecer o capital de giro que sua empresa precisa com as menores taxas de juros do mercado.",
    category: "Home Equity",
    date: "05 Mar 2024"
  },
  {
    slug: "vale-a-pena-fazer-portabilidade",
    title: "Vale a pena fazer portabilidade de financiamento hoje?",
    excerpt: "Muitas pessoas pagam parcelas altas simplesmente porque não sabem que podem transferir a dívida para outro banco com condições melhores sem custos absurdos.",
    category: "Educação Financeira",
    date: "28 Fev 2024"
  }
];

export default function BlogIndex() {
  return (
    <>
      <div className="bg-gray-50 py-24 px-6 border-b border-gray-100">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary tracking-tight">Blog Educativo</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Acreditamos que tomar crédito deve ser um processo consciente. Aqui reunimos conhecimento técnico simplificado para você.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
             <article key={post.slug} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(10,27,73,0.06)] hover:-translate-y-1 transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/10] bg-gray-50 relative overflow-hidden flex items-center justify-center border-b border-gray-100">
                <div className="absolute inset-0 bg-primary/5 group-hover:scale-110 transition-transform duration-700 ease-in-out"></div>
                <svg className="w-12 h-12 text-gray-300 z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H14" /></svg>
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur shadow-sm px-4 py-1.5 text-xs font-bold text-primary rounded-full z-10 tracking-wide uppercase">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <span className="text-sm font-bold text-accent mb-4 tracking-wider uppercase">{post.date}</span>
                <h2 className="text-xl font-bold text-primary mb-4 leading-tight group-hover:text-accent transition-colors">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>
                <p className="text-gray-600 mb-8 flex-1 leading-relaxed">
                  {post.excerpt}
                </p>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors mt-auto group/link text-sm">
                  Continuar lendo
                  <svg className="w-4 h-4 ml-2 group-hover/link:translate-x-1.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      
      <FinalCTA />
    </>
  );
}
