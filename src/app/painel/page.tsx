import Link from "next/link";

export default function Page() {
  return (
    <main className="placeholder">
      <p className="eyebrow">próxima fase</p>
      <h1>painel</h1>
      <p>Login real da dona e módulos ligados ao banco entram na fase 3.</p>
      <p>Esta página marca a estrutura. Ainda não vende, não cadastra e não cobra nada.</p>
      <Link className="button" href="/">Voltar para a página inicial</Link>
    </main>
  );
}
