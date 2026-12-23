import Link from "next/link";
import { discountPercent, totalStock } from "@/lib/store/rules.mjs";
import type { StoreProduct } from "@/lib/store/types";
import { formatPrice } from "@/lib/store/format";

export function ProductPhoto({ product, large = false }: { product: StoreProduct; large?: boolean }) {
  if (product.imageUrl) {
    return (
      // Foto oficial vem do Supabase Storage. next/image entra quando o domínio estiver definido.
      // eslint-disable-next-line @next/next/no-img-element
      <img className={large ? "photo large" : "photo"} src={product.imageUrl} alt={product.imageAlt ?? product.name} />
    );
  }
  const swatches = [...new Map(product.variants.map((variant) => [variant.colorName, variant.colorHex])).entries()];
  return (
    <div className={large ? "photo-placeholder large" : "photo-placeholder"} role="img" aria-label={`Foto oficial de ${product.name} ainda não enviada`}>
      <span className="placeholder-name">{product.name}</span>
      <span className="placeholder-swatches" aria-hidden="true">
        {swatches.map(([colorName, colorHex]) => (
          <i key={colorName} style={{ background: colorHex ?? "#ddd2c4" }} />
        ))}
      </span>
      <small>foto oficial em breve</small>
    </div>
  );
}

export function ProductCard({ product, isBestSeller }: { product: StoreProduct; isBestSeller: boolean }) {
  const discount = discountPercent(product.price, product.compareAtPrice);
  const soldOut = totalStock(product) === 0;
  return (
    <article className="card reveal">
      <Link className="card-photo" href={`/produto/${product.slug}`} aria-label={`Ver ${product.name}`}>
        <ProductPhoto product={product} />
        {isBestSeller ? (
          <span className="badge badge-best">Mais vendida</span>
        ) : discount > 0 ? (
          <span className="badge">-{discount}%</span>
        ) : null}
      </Link>
      <div className="card-body">
        <h3>
          <Link href={`/produto/${product.slug}`}>{product.name}</Link>
        </h3>
        {product.detail ? <p className="card-detail">{product.detail}</p> : null}
        {product.soldCount > 0 ? <p className="card-sold">{product.soldCount} vendidos</p> : null}
        <p className="card-price">
          <strong>{formatPrice(product.price)}</strong>
          {product.compareAtPrice ? <s>{formatPrice(product.compareAtPrice)}</s> : null}
          {isBestSeller && discount > 0 ? <span className="price-discount">-{discount}%</span> : null}
        </p>
        {soldOut ? <p className="sold-out">Esgotada no momento</p> : null}
      </div>
    </article>
  );
}
