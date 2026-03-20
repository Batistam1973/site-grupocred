import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 transition-all duration-300">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl text-primary tracking-tight hover:text-primary/90 transition-colors">
          Grupo<span className="text-accent">Cred</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium text-foreground/80">
          <Link href="/servicos" className="hover:text-primary transition-colors">Serviços</Link>
          <Link href="/sobre" className="hover:text-primary transition-colors">Sobre</Link>
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <Link href="/contato" className="hover:text-primary transition-colors">Contato</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden lg:flex px-4" href="https://wa.me/5527999999999">
            Falar no WhatsApp
          </Button>
          <Button variant="primary" href="/contato">
            Simular financiamento
          </Button>
        </div>
      </div>
    </header>
  );
}
