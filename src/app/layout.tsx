import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GrupoCred | Consultoria em Crédito Imobiliário",
  description:
    "Especialistas em crédito imobiliário em Vitória e Vila Velha, ES. +20 anos de experiência ajudando você a encontrar a melhor estratégia de financiamento com segurança jurídica.",
  openGraph: {
    title: "GrupoCred | Consultoria em Crédito Imobiliário",
    description: "Especialistas em crédito imobiliário no ES.",
    type: "website",
    locale: "pt_BR",
    url: "https://grupocred.com.br",
    siteName: "GrupoCred",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Organization", "LocalBusiness", "FinancialService"],
              "name": "GrupoCred Financiamentos",
              "url": "https://grupocred.com.br",
              "logo": "https://grupocred.com.br/logo.png",
              "description": "Consultoria especializada em crédito imobiliário em Vitória e Vila Velha, ES.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Rua José Alexandre Buaiz, 230 - Enseada do Suá",
                "addressLocality": "Vitória",
                "addressRegion": "ES",
                "postalCode": "29050-545",
                "addressCountry": "BR"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+55-27-99999-9999",
                "contactType": "customer service"
              },
              "telephone": "+55-27-9999-9999",
              "priceRange": "$$$"
            })
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
