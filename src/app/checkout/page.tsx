import Link from "next/link";

export default function Page() {
  return (
    <main className="placeholder">
      <p className="eyebrow">próxima fase</p>
      <h1>checkout</h1>
      <p>Sacola, entrega e pagamento real em ambiente de teste entram na fase 4.</p>
      <p>Esta página marca a estrutura. Ainda não vende, não cadastra e não cobra nada.</p>
      <Link className="button" href="/">Voltar para a página inicial</Link>
    </main>
  );
}
