# Órbita Store

Loja de roupas femininas de Fortaleza. Instagram [@orbitastore26](https://www.instagram.com/orbitastore26) e TikTok Shop @orbitastorece.

Este repositório guarda a loja real em construção e o protótipo validado com a dona.

## Estado atual

**Fase 2, vitrine, concluída neste código.**

- Home completa no visual validado: faixa de benefícios, navbar com menu de categorias de roupa, hero, blocos por categoria, destaque da mais vendida, grade, como comprar e rodapé.
- Filtros Todas, Novidades dos últimos 30 dias, categorias de roupa e Mais vendidos, com busca sem acento. A mais vendida abre a vitrine com selo.
- Página da peça com cor, tamanho, esgotado por combinação, tabela de medidas e sacola local por variação.
- Camada de dados tipada: lê do Supabase quando as variáveis estão configuradas e, sem elas, usa carga local equivalente ao seed para desenvolvimento e CI. A origem aparece no rodapé.
- Schema do Supabase versionado em `supabase/migrations/` e seed em `supabase/seed.sql`.
- Protótipo navegável preservado em `prototype/index.html`.

Ainda não vende: painel com login real é a fase 3 e checkout com Pix e cartão é a fase 4. Não há boleto. Fotos oficiais e estoque real ainda serão cadastrados.

## Stack

- Next.js, React e TypeScript.
- Supabase: Postgres, autenticação da dona e fotos dos produtos.
- Mercado Pago na fase de pagamento: Pix e cartão, conta no CNPJ da dona.
- Vercel na fase de publicação.

## Como rodar

Requer Node.js 20.9 ou mais novo.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000`.

A vitrine roda sem Supabase configurado, com a carga local de exemplo indicada no rodapé. Para ligar o banco, crie o projeto no Supabase, aplique migration e seed, e preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` no `.env.local`.

Nunca commite chave real. Este repositório é público. A chave `SUPABASE_SERVICE_ROLE_KEY` é só de servidor e entra nas variáveis de ambiente da hospedagem, nunca no código.

## Banco de dados

Crie um projeto no Supabase e aplique, nesta ordem:

1. `supabase/migrations/20261223000100_initial_schema.sql`
2. `supabase/seed.sql`

Pelo painel do Supabase, use o SQL Editor. Pela CLI do Supabase, com o projeto linkado:

```bash
supabase db push
supabase db execute --file supabase/seed.sql
```

O schema cria `categories`, `products`, `product_variants`, `coupons`, `orders`, `order_items` e `store_settings`, com índices, constraints e Row Level Security.

Leitura pública fica limitada a categorias ativas, produtos ativos, variantes de produtos ativos e configurações públicas. Escrita e dados privados exigem usuário autenticado. Na operação inicial, a única conta autenticada deve ser a da dona.

O seed mantém o histórico de vendidos, com a Blusa Borboleta em 103. Estoques são de exemplo, iguais aos do protótipo, e precisam ser substituídos pelos reais. Fotos oficiais ainda não entraram, por isso `image_url` fica nulo.

## Regras validadas

- Moda feminina geral, sem nicho.
- Novidades: peças cadastradas nos últimos 30 dias.
- Mais vendidos: ordenado pelo contador de vendidos. A peça com mais vendas abre a vitrine com selo.
- Desconto calculado de preço e preço riscado.
- Desconto no Pix só depois de escolher Pix.
- Entrega em Fortaleza por Uber e para outra cidade por excursão, combinando pelo WhatsApp e fora do total do site.
- Pagamento em Pix e cartão. Sem boleto.

## Comandos

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

## Fases

1. Estrutura: Next.js, schema, seed e página inicial mínima.
2. Vitrine: home, categorias, busca, página da peça e sacola local. Concluída neste código, aguardando o projeto Supabase para ler do banco.
3. Painel: login real da dona e módulos ligados ao banco.
4. Checkout: sacola, entrega e pagamento em ambiente de teste.
5. Validação com a dona, com fotos e estoque reais.
6. Publicação: domínio, pagamento em produção e troca dos links na bio.

## Documentação

- `docs/fase-2-vitrine.md`: o que a vitrine faz, limites e passo manual do Supabase.
- `docs/decisoes-e-pendencias.md`: decisões e pendências.
- `docs/catalogo-tiktok.md`: catálogo levantado no TikTok Shop.
- `docs/escopo-painel.md`: escopo do painel da dona.
- `docs/validacao.md`: roteiro de validação.
- `prototype/index.html`: protótipo navegável validado. Abra no navegador, sem instalar nada.
