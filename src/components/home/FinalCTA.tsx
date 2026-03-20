import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="relative py-28 bg-primary overflow-hidden">
      {/* Background decoration pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.05]" style={{backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}}></div>
      
      <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white tracking-tight leading-tight">
          Pronto para conquistar as chaves do seu novo imóvel?
        </h2>
        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
          Nossa equipe está aguardando para realizar uma simulação personalizada e sem custos para você. Descubra agora qual a aprovação disponível.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-5 justify-center">
          <Button size="lg" variant="accent" href="/contato" className="w-full sm:w-auto text-lg px-8 rounded-xl shadow-accent/20">
            Quero dar o primeiro passo
          </Button>
          <Button size="lg" variant="outline" href="https://wa.me/5527999999999" className="w-full sm:w-auto border-white/50 text-white hover:border-white hover:bg-white/10 hover:text-white text-lg px-8 rounded-xl transition-all">
            Falar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
