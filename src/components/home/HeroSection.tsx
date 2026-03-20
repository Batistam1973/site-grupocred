import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary text-white pt-24 pb-32 md:pt-32 md:pb-40 flex items-center">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-accent/50 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white tracking-tight">
            Financiamento imobiliário em <span className="text-accent">Vitória</span> e <span className="text-accent">Vila Velha</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl leading-relaxed">
            Sua consultoria personalizada. Comparamos as taxas de todos os bancos para
            encontrar a melhor estratégia para você, com foco na sua segurança jurídica.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
            <Button size="lg" variant="accent" href="/contato" className="w-full sm:w-auto">
              Simular financiamento
            </Button>
            <Button size="lg" variant="outline" href="https://wa.me/5527999999999" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary">
              Falar no WhatsApp
            </Button>
          </div>
        </div>
        <div className="flex-1 hidden md:block">
          {/* Premium Abstract Graphic element */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[4/3] bg-gradient-to-br from-primary-foreground/5 to-transparent flex items-center justify-center backdrop-blur-sm">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            <div className="relative text-center p-8 bg-black/20 backdrop-blur-md rounded-xl border border-white/10">
              <h2 className="text-2xl font-bold text-white mb-2">Seu novo lar</h2>
              <p className="text-white/80">A uma simulação de distância.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
