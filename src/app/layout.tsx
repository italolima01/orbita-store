import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Órbita Store",
  description: "Moda feminina em Fortaleza. Blusas e vestidos selecionados com cuidado.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <Link className="logo" href="/" aria-label="Órbita Store, página inicial">
            <span>órbita</span>
            <small>STORE</small>
          </Link>
          <nav aria-label="Navegação principal">
            <Link href="/">Todas</Link>
            <Link href="/vitrine">Novidades</Link>
            <Link href="/vitrine">Categorias</Link>
            <Link href="/vitrine">Mais vendidos</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>Entregas combinadas pelo WhatsApp.</p>
          <p>Fortaleza, Ceará</p>
        </footer>
      </body>
    </html>
  );
}
