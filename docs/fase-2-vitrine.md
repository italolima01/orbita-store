# Fase 2: vitrine

Data: 23/12/2026

## O que funciona

- Home no visual validado com a dona: fundo marfim, títulos serifados em caixa baixa, faixa de benefícios, navbar com Todas, Novidades, menu Categorias só com categorias de roupa e Mais vendidos.
- Hero "elegância para todos os dias", blocos por categoria, destaque da mais vendida, grade de produtos, como comprar e rodapé.
- Filtros e busca funcionais. Novidades são peças cadastradas nos últimos 30 dias. Mais vendidos ordena pelo contador de vendidos. A peça ativa com mais vendas abre o resultado com selo "Mais vendida" quando aparece nele.
- Card com nome, detalhe, vendidos, preço, preço riscado, selo de desconto calculado e aviso de esgotada quando o estoque total é zero. Sem foto oficial, mostra espaço reservado com as cores da peça.
- Página da peça com descrição, cor e tamanho das variantes, esgotado por combinação, tabela de medidas e quantidade. A sacola é local, salva no aparelho, com uma linha por peça, cor e tamanho.
- Animações leves de entrada, hover e mini zoom nas fotos, desligadas com `prefers-reduced-motion`.

## Origem dos dados

A camada de dados em `src/lib/store/data.ts` lê categorias, produtos ativos e variantes do Supabase quando `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` estão configuradas.

Sem essas variáveis, usa a carga local em `src/lib/store/local-catalog.ts`, equivalente a `supabase/seed.sql`, para desenvolvimento e CI. Estoques são de exemplo e fotos oficiais ainda não foram enviadas. O rodapé diz qual origem está em uso. Nada disso é dado real da loja.

## Passo manual para ligar o banco

1. Criar o projeto no Supabase.
2. Aplicar `supabase/migrations/20261223000100_initial_schema.sql` e depois `supabase/seed.sql`, pelo SQL Editor ou pela CLI.
3. Copiar a URL do projeto e a chave anon pública para `.env.local`, a partir de `.env.example`. Na hospedagem, cadastrar as mesmas variáveis no painel da Vercel.
4. Nunca commitar chave real neste repositório público. A chave de serviço fica só no servidor.

## Limites honestos

- Ainda não vende. A sacola não reserva estoque e não cobra nada. Checkout com Pix e cartão é a fase 4.
- Painel da dona ainda é página de estrutura. Login real e cadastro entram na fase 3.
- Logo segue em texto preto até o arquivo oficial entrar no repositório como asset.
- Fotos oficiais, estoque real, parcelamento final e domínio dependem da dona.
