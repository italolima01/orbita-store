"use client";

import Link from "next/link";
import { bagLineKey, useBag } from "@/components/bag";
import { formatPrice } from "@/lib/store/format";

export default function BagPage() {
  const { lines, setQuantity, removeLine } = useBag();
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const coupon = subtotal >= 60 ? 10 : 0;

  return (
    <main className="bag-page">
      <h1 className="page-title">sacola</h1>
      {lines.length === 0 ? (
        <div className="empty">
          <p>Sua sacola está vazia.</p>
          <Link className="button" href="/#vitrine">Ver a coleção</Link>
        </div>
      ) : (
        <>
          <ul className="bag-lines">
            {lines.map((line) => {
              const key = bagLineKey(line);
              return (
                <li key={key}>
                  <div>
                    <Link href={`/produto/${line.productSlug}`}>{line.productName}</Link>
                    <p>{line.colorName} · tamanho {line.size}</p>
                    <p>{formatPrice(line.unitPrice)} cada</p>
                  </div>
                  <div className="quantity-control" role="group" aria-label={`Quantidade de ${line.productName}, ${line.colorName}, tamanho ${line.size}`}>
                    <button type="button" aria-label="Diminuir" onClick={() => setQuantity(key, line.quantity - 1)}>−</button>
                    <output>{line.quantity}</output>
                    <button type="button" aria-label="Aumentar" onClick={() => setQuantity(key, line.quantity + 1)}>+</button>
                  </div>
                  <strong>{formatPrice(line.unitPrice * line.quantity)}</strong>
                  <button type="button" className="link-button" onClick={() => removeLine(key)}>Remover</button>
                </li>
              );
            })}
          </ul>
          <dl className="bag-summary">
            <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {coupon > 0 ? <div><dt>Cupom</dt><dd>-{formatPrice(coupon)}</dd></div> : null}
            <div><dt>Entrega</dt><dd>combinamos com você</dd></div>
            <div className="total"><dt>Total sem entrega</dt><dd>{formatPrice(subtotal - coupon)}</dd></div>
          </dl>
          <p className="phase-note">
            A finalização com Pix e cartão entra na fase do checkout. Nenhum pagamento é feito nesta etapa.
          </p>
          <Link className="button secondary" href="/#vitrine">Continuar olhando</Link>
        </>
      )}
    </main>
  );
}
