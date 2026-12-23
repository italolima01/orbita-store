import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">coleção</p>
        <h1>
          elegância para <em>todos os dias</em>
        </h1>
        <p className="lead">
          Blusas e vestidos selecionados com cuidado, com preços acessíveis e
          entrega combinada pelo WhatsApp.
        </p>
        <Link className="button" href="/vitrine">
          Ver a coleção
        </Link>
        <p className="phase-note">
          Fase 1, estrutura. A vitrine ligada ao banco entra na próxima fase.
          {isSupabaseConfigured
            ? " Supabase configurado neste ambiente."
            : " Supabase ainda não configurado neste ambiente."}
        </p>
      </section>

      <section className="phase-grid" aria-label="Próximas fases">
        <article>
          <h2>vitrine</h2>
          <p>Coleção completa, de blusas para o dia a dia a vestidos para ocasiões especiais.</p>
          <Link href="/vitrine">Abrir área da vitrine</Link>
        </article>
        <article>
          <h2>painel</h2>
          <p>Área da dona para produtos, pedidos, promoções e configurações.</p>
          <Link href="/painel">Abrir área do painel</Link>
        </article>
        <article>
          <h2>checkout</h2>
          <p>Compra no site com Pix e cartão. Sem boleto.</p>
          <Link href="/checkout">Abrir área do checkout</Link>
        </article>
      </section>
    </main>
  );
}
