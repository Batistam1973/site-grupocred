import { CheckCircle2 } from "lucide-react";

export function Benefits() {
  const benefits = [
    "Comparamos múltiplos bancos simultaneamente",
    "Evite a burocracia, nós fazemos o trabalho difícil",
    "Total segurança jurídica na sua compra",
    "Garantia das melhores taxas para o seu perfil",
    "Acompanhamento presencial no cartório (ES)",
    "Consultoria e assessoria 100% gratuita"
  ];

  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary tracking-tight">
              Por que escolher uma <span className="text-accent">Consultoria</span> e não o seu banco?
            </h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              O gerente do banco atende aos interesses do próprio banco. Nós trabalhamos em prol de encontrar <strong className="text-primary font-bold">a melhor opção de mercado disponível para você</strong>. Oferecemos uma comparação absolutamente independente e imparcial com suporte humano do início ao fim.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((text, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1 bg-accent/20 p-1 rounded-full text-accent flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-gray-700 font-medium leading-tight">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 w-full lg:w-auto mt-10 lg:mt-0 relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white aspect-[4/3] p-2 border border-gray-100 flex flex-col pt-8 bg-gradient-to-br from-white to-gray-50 group-hover:shadow-[0_20px_60px_rgba(10,27,73,0.1)] transition-all duration-500">
               {/* Dashboard illustration mockup */}
               <div className="px-8 mb-6">
                 <div className="h-6 w-40 bg-gray-200 rounded-full mb-3"></div>
                 <div className="h-4 w-56 bg-gray-100 rounded-full"></div>
               </div>
               <div className="flex-1 border-t px-8 pt-8 flex items-end gap-6 justify-between mt-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-50 via-white to-gray-100 pb-0">
                 <div className="w-full max-w-[100px] h-[65%] bg-blue-100/50 rounded-t-2xl border border-b-0 border-blue-200/50 group-hover:h-[68%] transition-all duration-700 ease-out relative">
                   <div className="absolute top-4 left-0 right-0 text-center text-blue-800/60 font-bold text-xs">Banco A</div>
                 </div>
                 <div className="w-full max-w-[100px] h-[90%] bg-primary/10 rounded-t-2xl border border-b-0 border-primary/20 group-hover:h-[95%] transition-all duration-700 ease-out delay-100 relative shadow-[0_-10px_20px_rgba(10,27,73,0.05)]">
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold py-1 px-3 rounded-full flex items-center gap-1 shadow-lg whitespace-nowrap z-10">
                     <svg className="w-3 h-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> Menor Taxa
                   </div>
                   <div className="absolute top-4 left-0 right-0 text-center text-primary/80 font-bold text-xs">Aprovado!</div>
                 </div>
                 <div className="w-full max-w-[100px] h-[55%] bg-gray-100 rounded-t-2xl border border-b-0 border-gray-200/80 group-hover:h-[60%] transition-all duration-700 ease-out delay-200 relative">
                    <div className="absolute top-4 left-0 right-0 text-center text-gray-500 font-bold text-xs">Seu Banco</div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
