# CI/CD

Automação do repositório no GitHub Actions, configurada em 23/12/2026.

## O que é

- CI, integração contínua: a cada push na `main` e a cada pull request, o GitHub roda as verificações sozinho numa máquina limpa. Se algo quebrar, o commit ganha um X vermelho e a gente sabe na hora, sem depender de testar na mão. É o mesmo papel da pipeline do GitLab no Nubia.
- CD, entrega contínua: quando o push na `main` passa na validação, o site é publicado automaticamente no GitHub Pages. Sem subir arquivo na mão.

## Como está montado aqui

- `.github/workflows/ci.yml`: roda `node scripts/validar.mjs`, que confere arquivos essenciais, título, sintaxe de cada script embutido no `prototype/index.html` e links internos do README.
- `.github/workflows/cd.yml`: valida de novo, monta a pasta `_site` só com o protótipo e publica no GitHub Pages. Também pode ser disparado na mão pela aba Actions.
- Para o CD funcionar, o Pages do repositório precisa estar com a fonte em GitHub Actions, em Settings, Pages.

## Quando a loja real entrar

Quando o projeto Next.js entrar no repositório, o CI ganha instalação de dependências, lint, typecheck, testes e build, e o CD passa a publicar na Vercel. A estrutura de dois workflows continua a mesma, só mudam os passos.
