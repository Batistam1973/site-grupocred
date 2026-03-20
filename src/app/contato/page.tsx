import { Button } from "@/components/ui/Button";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato e Simulação Gratuita | GrupoCred ES",
  description: "Faça sua simulação gratuita ou entre em contato com a nossa equipe de especialistas de crédito imobiliário em Vitória e Vila Velha, ES.",
};

export default function ContatoPage() {
  return (
    <>
      <div className="bg-primary text-white py-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Fale Conosco</h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
            Estamos prontos para analisar seu perfil e apresentar as melhores soluções de crédito do mercado.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          
          {/* Formulário */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                 <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
               </div>
               <h2 className="text-3xl font-bold text-primary tracking-tight">Simulação Gratuita</h2>
            </div>
            <p className="text-gray-600 mb-8 ml-13">Preencha os dados abaixo de forma segura para analisarmos o seu caso.</p>
            
            <form className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-primary ml-1">Nome Completo</label>
                <input type="text" id="name" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-sm" placeholder="Como devemos chamá-lo?" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold text-primary ml-1">WhatsApp</label>
                  <input type="tel" id="phone" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-sm" placeholder="(00) 00000-0000" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-primary ml-1">E-mail</label>
                  <input type="email" id="email" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-sm" placeholder="seu@email.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="income" className="text-sm font-bold text-primary ml-1">Sua Renda Bruta</label>
                  <input type="text" id="income" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-sm" placeholder="R$ 0.000,00" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="property" className="text-sm font-bold text-primary ml-1">Valor do Imóvel</label>
                  <input type="text" id="property" className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all shadow-sm" placeholder="R$ 0.000,00" />
                </div>
              </div>

              <Button type="button" variant="primary" size="lg" className="w-full mt-6 text-lg py-4 rounded-xl shadow-[0_8px_20px_rgba(10,27,73,0.15)] hover:shadow-[0_8px_25px_rgba(10,27,73,0.25)]">
                Solicitar Simulação Oficial
              </Button>
              <p className="text-xs text-center text-gray-400 mt-4 leading-relaxed px-4">Ao enviar este formulário, você autoriza nossos consultores a entrarem em contato com você via telefone e e-mail. Garantimos sigilo bancário.</p>
            </form>
          </div>

          {/* Informações */}
          <div className="flex flex-col justify-center space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-8 tracking-tight">Outros canais de atendimento</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="bg-white p-4 rounded-2xl text-accent shadow-sm border border-gray-100 group-hover:bg-accent group-hover:text-white transition-colors">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-gray-900 text-lg">WhatsApp</h4>
                    <p className="text-gray-500 text-sm mb-2">Simulações e dúvidas rápidas</p>
                    <a href="https://wa.me/5527999999999" className="text-accent font-bold hover:underline transition-all">(27) 9999-9999</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="bg-white p-4 rounded-2xl text-primary shadow-sm border border-gray-100 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-gray-900 text-lg">Telefone Fixo</h4>
                    <p className="text-gray-500 text-sm mb-2">Dias úteis, de 9h às 18h</p>
                    <a href="tel:02733333333" className="text-primary font-bold hover:underline transition-all">(27) 3333-3333</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="bg-white p-4 rounded-2xl text-primary shadow-sm border border-gray-100 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-gray-900 text-lg">E-mail</h4>
                    <p className="text-gray-500 text-sm mb-2">Envio da documentação e propostas</p>
                    <a href="mailto:contato@grupocred.com.br" className="text-primary font-bold hover:underline transition-all">contato@grupocred.com.br</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-12">
              <div className="flex items-start gap-4">
                <div className="bg-primary/5 p-4 rounded-2xl text-primary border border-primary/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="mt-1">
                  <h4 className="font-bold text-primary text-xl mb-3">Nosso Escritório</h4>
                  <address className="not-italic text-gray-600 leading-relaxed text-sm">
                    <strong>Ed. Praia da Enseada</strong><br/>
                    Rua José Alexandre Buaiz, 230<br/>
                    Enseada do Suá, Vitória - ES<br/>
                    CEP 29050-545
                  </address>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
