"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { discountPercent } from "@/lib/store/rules.mjs";
import type { StoreProduct } from "@/lib/store/types";
import { formatPrice } from "@/lib/store/format";
import { useBag } from "./bag";
import { ProductPhoto } from "./product-card";

export function ProductDetail({ product, isBestSeller }: { product: StoreProduct; isBestSeller: boolean }) {
  const { addLine } = useBag();
  const colors = useMemo(
    () => [...new Map(product.variants.map((variant) => [variant.colorName, variant])).values()],
    [product],
  );
  const sizes = useMemo(() => [...new Set(product.variants.map((variant) => variant.size))], [product]);
  const [colorName, setColorName] = useState(colors[0]?.colorName ?? "");
  const [size, setSize] = useState(sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const variant = product.variants.find((item) => item.colorName === colorName && item.size === size);
  const stock = variant?.stock ?? 0;
  const discount = discountPercent(product.price, product.compareAtPrice);

  function chooseColor(nextColor: string) {
    setColorName(nextColor);
    setAdded(false);
    const available = product.variants.find((item) => item.colorName === nextColor && item.stock > 0);
    if (available && !product.variants.some((item) => item.colorName === nextColor && item.size === size && item.stock > 0)) {
      setSize(available.size);
    }
    setQuantity(1);
  }

  function addToBag() {
    if (!variant || stock === 0) return;
    addLine({
      productSlug: product.slug,
      productName: product.name,
      colorName,
      size,
      quantity: Math.min(quantity, stock),
      unitPrice: product.price,
    });
    setAdded(true);
  }

  return (
    <main className="product-page">
      <p className="breadcrumb">
        <Link href="/#vitrine">Vitrine</Link> · {product.categoryName}
      </p>
      <div className="product-layout">
        <div className="product-photo-wrap">
          <ProductPhoto product={product} large />
          {isBestSeller ? <span className="badge badge-best">Mais vendida</span> : null}
        </div>
        <section aria-labelledby="produto-titulo">
          <h1 id="produto-titulo" className="product-title">{product.name}</h1>
          {product.detail ? <p className="card-detail">{product.detail}</p> : null}
          {product.soldCount > 0 ? <p className="card-sold">{product.soldCount} vendidos</p> : null}
          <p className="card-price product-price">
            <strong>{formatPrice(product.price)}</strong>
            {product.compareAtPrice ? <s>{formatPrice(product.compareAtPrice)}</s> : null}
            {discount > 0 ? <span className="price-discount">-{discount}%</span> : null}
          </p>
          {product.description ? <p className="product-description">{product.description}</p> : null}

          <fieldset className="option-group">
            <legend>Cor: {colorName}</legend>
            <div className="option-row">
              {colors.map((color) => (
                <button
                  key={color.colorName}
                  type="button"
                  className={colorName === color.colorName ? "swatch active" : "swatch"}
                  aria-pressed={colorName === color.colorName}
                  onClick={() => chooseColor(color.colorName)}
                >
                  <i style={{ background: color.colorHex ?? "#ddd2c4" }} aria-hidden="true" />
                  {color.colorName}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="option-group">
            <legend>Tamanho: {size}</legend>
            <div className="option-row">
              {sizes.map((option) => {
                const optionStock =
                  product.variants.find((item) => item.colorName === colorName && item.size === option)?.stock ?? 0;
                return (
                  <button
                    key={option}
                    type="button"
                    className={size === option ? "chip active" : "chip"}
                    aria-pressed={size === option}
                    disabled={optionStock === 0}
                    onClick={() => {
                      setSize(option);
                      setQuantity(1);
                      setAdded(false);
                    }}
                  >
                    {option}
                    {optionStock === 0 ? " esgotado" : ""}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="quantity-row">
            <span id="quantidade-rotulo">Quantidade</span>
            <div className="quantity-control" role="group" aria-labelledby="quantidade-rotulo">
              <button type="button" aria-label="Diminuir quantidade" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>
                −
              </button>
              <output aria-live="polite">{quantity}</output>
              <button
                type="button"
                aria-label="Aumentar quantidade"
                disabled={quantity >= stock}
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
            <span className="stock-note">
              {stock > 0 ? `${colorName}, tamanho ${size}` : "Combinação esgotada"}
            </span>
          </div>

          <button type="button" className="button buy" disabled={stock === 0} onClick={addToBag}>
            {stock === 0 ? "Esgotada nesta cor e tamanho" : "Adicionar à sacola"}
          </button>
          {added ? (
            <p className="added-note" role="status">
              {quantity} × {product.name}, {colorName}, tamanho {size}, na sacola.{" "}
              <Link href="/sacola">Ver sacola</Link>
            </p>
          ) : null}
          <p className="phase-note">
            A finalização da compra entra na fase do checkout. Por enquanto a sacola fica salva neste aparelho.
          </p>

          <details className="measures">
            <summary>Tabela de medidas</summary>
            <table>
              <thead>
                <tr><th>Tamanho</th><th>Busto</th><th>Cintura</th><th>Quadril</th></tr>
              </thead>
              <tbody>
                <tr><td>P</td><td>86 cm</td><td>68 cm</td><td>94 cm</td></tr>
                <tr><td>M</td><td>92 cm</td><td>74 cm</td><td>100 cm</td></tr>
                <tr><td>G</td><td>98 cm</td><td>80 cm</td><td>106 cm</td></tr>
              </tbody>
            </table>
            <p>Peças em tamanho único vestem do P ao G. Confira as medidas antes de fechar.</p>
          </details>
        </section>
      </div>
    </main>
  );
}
