export function ProcessSteps() {
  const steps = [
    { num: "01", title: "Diagnóstico", desc: "Análise gratuita do seu perfil financeiro e capacidade real de pagamento." },
    { num: "02", title: "Simulação", desc: "Comparamos múltiplos bancos e apresentamos a melhor proposta com segurança." },
    { num: "03", title: "Aprovação", desc: "Cuidamos de toda a burocracia de crédito e análise da documentação." },
    { num: "04", title: "Assinatura", desc: "Acompanhamos você até o cartório para a assinatura do contrato final." },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary tracking-tight">Como Funciona</h2>
          <p className="text-lg text-gray-600">Um processo simples, transparente e sem burocracias sob a nossa gestão e responsabilidade.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[45px] left-[12%] right-[12%] h-1 border-t-2 border-dashed border-gray-200 z-0"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full border-[6px] border-white shadow-[0_0_20px_rgba(0,0,0,0.05)] flex items-center justify-center text-2xl font-black text-gray-200 mb-8 group-hover:border-accent/20 group-hover:text-accent transition-all duration-500 relative">
                <div className="absolute inset-2 rounded-full border border-gray-100 group-hover:border-accent/40 group-hover:bg-accent/5 transition-colors"></div>
                <span className="relative z-10">{step.num}</span>
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">{step.title}</h3>
              <p className="text-gray-600 max-w-[250px] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
