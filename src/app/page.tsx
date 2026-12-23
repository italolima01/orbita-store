import Link from "next/link";
import { formatPrice } from "@/lib/store/format";
import { ProductPhoto } from "@/components/product-card";
import { Storefront } from "@/components/storefront";
import { getCatalog } from "@/lib/store/data";
import { bestSeller, discountPercent } from "@/lib/store/rules.mjs";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ filtro?: string }>;
}) {
  const [{ filtro }, catalog] = await Promise.all([searchParams, getCatalog()]);
  const validFilters = new Set(["todas", "novidades", "mais-vendidos", ...catalog.categories.map((c) => c.slug)]);
  const initialFilter = filtro && validFilters.has(filtro) ? filtro : "todas";
  const top = bestSeller(catalog.products);
  const prices = catalog.products.map((product) => product.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  return (
    <main>
      <section className="hero">
        <div className="hero-copy reveal">
          <p className="eyebrow">moda feminina · Fortaleza</p>
          <h1>
            elegância para <em>todos os dias</em>
          </h1>
          <p className="lead">
            Blusas e vestidos selecionados com cuidado, com preços acessíveis e entrega combinada pelo WhatsApp.
          </p>
          <ul className="hero-points">
            <li>peças de {formatPrice(minPrice)} a {formatPrice(maxPrice)}</li>
            <li>pix com 5% de desconto</li>
            <li>cartão em até 3x sem juros</li>
          </ul>
          <Link className="button" href="#vitrine">Ver a coleção</Link>
        </div>
        {top ? (
          <Link className="hero-photo reveal" href={`/produto/${top.slug}`} aria-label={`Ver ${top.name}, a mais vendida`}>
            <ProductPhoto product={top} large />
            <span className="badge badge-best">Mais vendida</span>
          </Link>
        ) : null}
      </section>

      <section className="trust-row" aria-label="Como a loja funciona">
        <article>
          <h2>Pronta entrega</h2>
          <p>Peças prontas em Fortaleza, separadas após a confirmação.</p>
        </article>
        <article>
          <h2>Cupom de R$ 10</h2>
          <p>Em pedidos a partir de R$ 60, aplicado direto na sacola.</p>
        </article>
        <article>
          <h2>Medidas na página</h2>
          <p>Tabela P, M e G em cada peça para acertar o tamanho.</p>
        </article>
      </section>

      <section className="category-blocks" aria-labelledby="categorias-titulo">
        <h2 id="categorias-titulo">por categoria</h2>
        <p className="section-subtitle">Escolha por onde começar.</p>
        <div className="category-grid">
          {catalog.categories.map((category) => {
            const sample = catalog.products.find((product) => product.categorySlug === category.slug);
            return (
              <Link key={category.slug} className="category-block reveal" href={`/?filtro=${category.slug}#vitrine`}>
                {sample ? <ProductPhoto product={sample} /> : null}
                <span>{category.name.toLowerCase()}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {top ? (
        <section className="featured" aria-labelledby="destaque-titulo">
          <div className="featured-photo">
            <ProductPhoto product={top} large />
            <span className="badge badge-best">Mais vendida</span>
          </div>
          <div>
            <p className="eyebrow">mais vendida da loja</p>
            <h2 id="destaque-titulo">{top.name}</h2>
            {top.description ? <p className="lead">{top.description}</p> : null}
            <p className="card-sold">{top.soldCount} vendidas</p>
            <p className="card-price product-price">
              <strong>{formatPrice(top.price)}</strong>
              {top.compareAtPrice ? <s>{formatPrice(top.compareAtPrice)}</s> : null}
              {discountPercent(top.price, top.compareAtPrice) > 0 ? (
                <span className="price-discount">-{discountPercent(top.price, top.compareAtPrice)}%</span>
              ) : null}
            </p>
            <Link className="button" href={`/produto/${top.slug}`}>Ver a peça</Link>
          </div>
        </section>
      ) : null}

      <Storefront products={catalog.products} categories={catalog.categories} initialFilter={initialFilter} />

      <section className="how" aria-labelledby="como-comprar-titulo">
        <h2 id="como-comprar-titulo">como comprar</h2>
        <ol>
          <li>
            <strong>Escolha a peça</strong>
            <span>Confira cor, tamanho e medidas e monte sua sacola.</span>
          </li>
          <li>
            <strong>Finalize aqui no site</strong>
            <span>Pix com 5% de desconto ou cartão em até 3x sem juros.</span>
          </li>
          <li>
            <strong>Receba sua peça</strong>
            <span>Entrega combinada pelo WhatsApp.</span>
          </li>
        </ol>
      </section>
    </main>
  );
}
