import Link from "next/link";

export default function Page() {
  return (
    <main className="placeholder">
      <p className="eyebrow">próxima fase</p>
      <h1>vitrine</h1>
      <p>Home, categorias, busca e página da peça lendo do Supabase entram na fase 2.</p>
      <p>Esta página marca a estrutura. Ainda não vende, não cadastra e não cobra nada.</p>
      <Link className="button" href="/">Voltar para a página inicial</Link>
    </main>
  );
}
