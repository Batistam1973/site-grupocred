import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-12 md:py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-3xl font-bold mb-4 text-white">Grupo<span className="text-accent">Cred</span></h3>
          <p className="text-white/80 mb-6 max-w-sm leading-relaxed">
            Consultoria especializada em crédito imobiliário em Vitória e Vila Velha. +20 anos de experiência realizando sonhos com segurança.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-6 text-white tracking-wide">Serviços</h4>
          <ul className="space-y-3 text-white/80">
            <li><Link href="/financiamento-imobiliario" className="hover:text-accent transition">Financiamento Imobiliário</Link></li>
            <li><Link href="/home-equity" className="hover:text-accent transition">Home Equity</Link></li>
            <li><Link href="/portabilidade" className="hover:text-accent transition">Portabilidade</Link></li>
            <li><Link href="/regularizacao-de-imoveis" className="hover:text-accent transition">Regularização de Imóveis</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-6 text-white tracking-wide">Empresa</h4>
          <ul className="space-y-3 text-white/80">
            <li><Link href="/sobre" className="hover:text-accent transition">Sobre nós</Link></li>
            <li><Link href="/blog" className="hover:text-accent transition">Blog</Link></li>
            <li><Link href="/contato" className="hover:text-accent transition">Contato</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-lg mb-6 text-white tracking-wide">Contato</h4>
          <address className="not-italic text-white/80 space-y-3">
            <p>Rua José Alexandre Buaiz, 230</p>
            <p>Enseada do Suá - Vitória, ES</p>
            <p>WhatsApp: (27) 9999-9999</p>
            <p>Email: contato@grupocred.com.br</p>
          </address>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-white/60 text-sm">
        <p>&copy; {new Date().getFullYear()} GrupoCred. Todos os direitos reservados.</p>
        <p className="mt-2 md:mt-0 font-medium">Atenção: Não somos uma instituição financeira.</p>
      </div>
    </footer>
  );
}
