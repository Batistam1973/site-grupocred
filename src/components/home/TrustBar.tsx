import { ShieldCheck, Award, Users } from "lucide-react";

export function TrustBar() {
  return (
    <section className="bg-white border-b border-gray-100 py-10 shadow-lg relative z-20 -mt-12 mx-auto w-[90%] max-w-6xl rounded-2xl">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-100">
        <div className="flex items-center gap-4 w-full justify-center md:justify-center pt-4 md:pt-0">
          <div className="bg-accent/10 p-4 rounded-full">
            <Award className="w-8 h-8 text-accent flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-bold text-primary text-lg">20+ anos de mercado</h4>
            <p className="text-sm text-gray-500">Experiência desde 2004</p>
          </div>
        </div>
        <div className="flex items-center gap-4 w-full justify-center md:justify-center pt-4 md:pt-0">
          <div className="bg-accent/10 p-4 rounded-full">
            <ShieldCheck className="w-8 h-8 text-accent flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-bold text-primary text-lg">Segurança Jurídica</h4>
            <p className="text-sm text-gray-500">Especialistas em imobiliário</p>
          </div>
        </div>
        <div className="flex items-center gap-4 w-full justify-center md:justify-center pt-4 md:pt-0">
          <div className="bg-accent/10 p-4 rounded-full">
            <Users className="w-8 h-8 text-accent flex-shrink-0" />
          </div>
          <div>
            <h4 className="font-bold text-primary text-lg">Atendimento Personalizado</h4>
            <p className="text-sm text-gray-500">Focado no seu perfil e momento</p>
          </div>
        </div>
      </div>
    </section>
  );
}
