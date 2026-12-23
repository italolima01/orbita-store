"use client";

import { useMemo, useState } from "react";
import { bestSeller, filterProducts } from "@/lib/store/rules.mjs";
import type { StoreCategory, StoreProduct } from "@/lib/store/types";
import { ProductCard } from "./product-card";

const SUBTITLES: Record<string, { title: string; subtitle: string }> = {
  todas: {
    title: "a vitrine",
    subtitle: "Coleção completa, de blusas para o dia a dia a vestidos para ocasiões especiais.",
  },
  novidades: { title: "novidades", subtitle: "Peças recém-chegadas à coleção." },
  blusas: {
    title: "blusas",
    subtitle: "Blusas leves e versáteis, pensadas para acompanhar a rotina com elegância.",
  },
  vestidos: { title: "vestidos", subtitle: "Vestidos para ocasiões especiais, com caimento e presença." },
  "mais-vendidos": { title: "mais vendidos", subtitle: "As peças mais procuradas pelas clientes." },
};

export function Storefront({
  products,
  categories,
  initialFilter,
}: {
  products: StoreProduct[];
  categories: StoreCategory[];
  initialFilter: string;
}) {
  const [filter, setFilter] = useState(initialFilter);
  const [search, setSearch] = useState("");
  const top = useMemo(() => bestSeller(products), [products]);
  const visible = useMemo<StoreProduct[]>(
    () => filterProducts(products, { filter, search }),
    [products, filter, search],
  );
  const heading = SUBTITLES[filter] ?? {
    title: categories.find((category) => category.slug === filter)?.name.toLowerCase() ?? "a vitrine",
    subtitle: "Peças selecionadas da coleção.",
  };

  return (
    <section id="vitrine" className="storefront" aria-labelledby="vitrine-titulo">
      <div className="storefront-head">
        <div>
          <h2 id="vitrine-titulo">{heading.title}</h2>
          <p>{heading.subtitle}</p>
        </div>
        <label className="search">
          <span>Buscar peça</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar na vitrine"
          />
        </label>
      </div>

      <div className="filter-row" role="group" aria-label="Filtrar vitrine">
        {[
          { value: "todas", label: "Todas" },
          { value: "novidades", label: "Novidades" },
          ...categories.map((category) => ({ value: category.slug, label: category.name })),
          { value: "mais-vendidos", label: "Mais vendidos" },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            className={filter === option.value ? "chip active" : "chip"}
            aria-pressed={filter === option.value}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty">
          <p>{search ? `Nada encontrado para "${search}".` : "Nenhuma peça nesta seção no momento."}</p>
          {search ? (
            <button type="button" className="button secondary" onClick={() => setSearch("")}>
              Limpar busca
            </button>
          ) : null}
        </div>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} isBestSeller={top?.id === product.id} />
          ))}
        </div>
      )}
    </section>
  );
}
