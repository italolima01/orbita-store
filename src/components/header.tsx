"use client";

import Link from "next/link";
import { useBag } from "./bag";
import type { StoreCategory } from "@/lib/store/types";

export function Header({ categories }: { categories: StoreCategory[] }) {
  const { count } = useBag();
  return (
    <>
      <div className="benefit-bar">
        <span>Moda feminina</span>
        <span>Cupom de R$ 10 a partir de R$ 60</span>
        <span>Pix com 5% de desconto</span>
        <span>Fortaleza/CE</span>
      </div>
      <header className="site-header">
        <Link className="logo" href="/" aria-label="Órbita Store, página inicial">
          <span>órbita</span>
          <small>STORE</small>
        </Link>
        <nav aria-label="Navegação principal">
          <Link href="/?filtro=todas#vitrine">Todas</Link>
          <Link href="/?filtro=novidades#vitrine">Novidades</Link>
          <details className="categories-menu">
            <summary>Categorias</summary>
            <div className="categories-list">
              {categories.map((category) => (
                <Link key={category.slug} href={`/?filtro=${category.slug}#vitrine`}>
                  {category.name}
                </Link>
              ))}
            </div>
          </details>
          <Link href="/?filtro=mais-vendidos#vitrine">Mais vendidos</Link>
          <Link href="/sacola" aria-label={`Sacola com ${count} ${count === 1 ? "item" : "itens"}`}>
            Sacola{count > 0 ? ` (${count})` : ""}
          </Link>
        </nav>
      </header>
    </>
  );
}
