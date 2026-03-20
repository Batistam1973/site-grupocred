import { Home, Landmark, ArrowRightLeft, FileCheck } from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "financiamento-imobiliario",
    title: "Financiamento Imobiliário",
    description: "Ajudamos você a comprar o seu imóvel novo ou usado comparando as melhores taxas do mercado.",
    icon: Home,
  },
  {
    id: "home-equity",
    title: "Home Equity",
    description: "Crédito com garantia de imóvel. As menores taxas para você investir no seu negócio ou quitar dívidas.",
    icon: Landmark,
  },
  {
    id: "portabilidade",
    title: "Portabilidade",
    description: "Traga o seu financiamento imobiliário atual para outro banco e reduza o valor das suas parcelas substancialmente.",
    icon: ArrowRightLeft,
  },
  {
    id: "regularizacao-de-imoveis",
    title: "Regularização de Imóveis",
    description: "Cuidamos de toda a burocracia para regularizar a documentação do seu imóvel para viabilizar um financiamento.",
    icon: FileCheck,
  },
];

export function ServicesGrid() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary tracking-tight">Nossas Soluções</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Muito além do financiamento bancário. Uma consultoria completa para estruturar a sua compra com total segurança jurídica e as melhores condições de mercado.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div 
                key={service.id}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                  <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-primary">{service.title}</h3>
                <p className="text-gray-600 mb-8 flex-1 leading-relaxed">
                  {service.description}
                </p>
                <Link 
                  href={`/${service.id}`}
                  className="inline-flex items-center text-accent font-semibold hover:text-primary transition-colors mt-auto"
                >
                  Saiba mais
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
