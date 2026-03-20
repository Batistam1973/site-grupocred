import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Carlos Eduardo Costa",
      role: "Médico - Vitória/ES",
      text: "Eu estava quase fechando com meu banco. A GrupoCred mostrou uma taxa muito melhor em outra instituição e cuidou da papelada. Literalmente economizei milhares de reais.",
    },
    {
      name: "Mariana Silva",
      role: "Empresária - Vila Velha/ES",
      text: "O atendimento deles é um diferencial absurdo. Eu não entendia nada de financiamento e eles me guiaram passo a passo com muita segurança. Indico para todo mundo.",
    },
    {
      name: "Roberto e Ana",
      role: "Casal - Praia da Costa/ES",
      text: "Fizemos a simulação online e rapidamente já tínhamos resposta. A agilidade e a transparência no processo nos deixaram tranquilos. A assinatura foi mais rápida que imaginávamos.",
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary tracking-tight">Quem confia na gente</h2>
          <p className="text-lg text-gray-600">
            Mais de milhares de famílias capixabas realizaram o próprio sonho através de nossa consultoria imparcial.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full bg-gradient-to-tr from-white to-gray-50/50">
              <div className="flex gap-1 mb-6 text-amber-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-gray-700 leading-relaxed font-medium mb-8 flex-1 italic text-lg">
                &quot;{t.text}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold text-xl ring-2 ring-accent/20 ring-offset-2">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-primary">{t.name}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest mt-1 font-semibold">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
