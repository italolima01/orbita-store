import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";

let falhas = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? "ok" : "FALHOU"} - ${msg}`);
  if (!cond) falhas++;
};

// Arquivos essenciais
for (const f of ["prototype/index.html", "README.md", "package.json", "docs/decisoes-e-pendencias.md"]) {
  ok(existsSync(f), `existe ${f}`);
}

const html = readFileSync("prototype/index.html", "utf8");
ok(html.length > 10000, "prototype/index.html tem conteúdo");
ok(/<title>[^<]+<\/title>/.test(html), "prototype/index.html tem título");

// Sintaxe de cada script embutido
const scripts = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
ok(scripts.length > 0, `scripts embutidos encontrados (${scripts.length})`);
scripts.forEach((codigo, i) => {
  try {
    new vm.Script(codigo);
    ok(true, `script ${i + 1} com sintaxe válida`);
  } catch (e) {
    ok(false, `script ${i + 1} com erro de sintaxe: ${e.message}`);
  }
});

// Links internos do README apontam para arquivos que existem
const readme = readFileSync("README.md", "utf8");
for (const [, alvo] of readme.matchAll(/\]\((docs\/[^)]+)\)/g)) {
  ok(existsSync(alvo), `link do README existe: ${alvo}`);
}

if (falhas > 0) {
  console.error(`\n${falhas} verificação(ões) falharam.`);
  process.exit(1);
}
console.log("\nTudo certo.");
