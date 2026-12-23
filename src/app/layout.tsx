import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BagProvider } from "@/components/bag";
import { Header } from "@/components/header";
import { getCatalog } from "@/lib/store/data";
import "./globals.css";

export const metadata: Metadata = {
  title: "Órbita Store",
  description: "Moda feminina em Fortaleza. Blusas e vestidos selecionados com cuidado.",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const catalog = await getCatalog();
  return (
    <html lang="pt-BR">
      <body>
        <BagProvider>
          <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
          <Header categories={catalog.categories} />
          <div id="conteudo">{children}</div>
          <footer className="site-footer">
            <div>
              <p className="footer-logo">órbita <small>STORE</small></p>
              <p>Moda feminina em Fortaleza.</p>
            </div>
            <nav aria-label="Rodapé">
              <Link href="/?filtro=todas#vitrine">Todas</Link>
              <Link href="/?filtro=novidades#vitrine">Novidades</Link>
              <Link href="/?filtro=mais-vendidos#vitrine">Mais vendidos</Link>
              <Link href="/sacola">Sacola</Link>
            </nav>
            <div>
              <p>Entregas combinadas pelo WhatsApp.</p>
              <p>Fortaleza, Ceará</p>
              <p className="source-note">
                {catalog.source === "supabase"
                  ? "Vitrine ligada ao banco da loja."
                  : "Ambiente de desenvolvimento com carga local de exemplo. Fotos e estoques reais ainda serão cadastrados."}
              </p>
            </div>
          </footer>
        </BagProvider>
      </body>
    </html>
  );
}
