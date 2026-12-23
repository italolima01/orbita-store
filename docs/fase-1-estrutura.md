# Fase 1: estrutura

Entregue em 23/12/2026, depois da aprovação do plano da loja real.

## O que entrou

- Next.js com TypeScript e App Router na raiz do repositório.
- Protótipo movido para `prototype/index.html`, sem apagar a documentação existente.
- Página inicial mínima no visual marfim e serifado.
- Rotas `/vitrine`, `/painel` e `/checkout` marcadas como próximas fases.
- Cliente Supabase preparado por variáveis de ambiente, sem chave real no repositório.
- Migration inicial com produtos, variantes, categorias, pedidos, itens, cupons e configurações.
- RLS ligado, com leitura pública limitada e escrita autenticada.
- Seed com catálogo atual, histórico de vendidos e estoques de exemplo identificados.
- Testes das regras de desconto, novidade e mais vendida.

## Limites honestos

- Nenhuma conta Supabase, Vercel ou Mercado Pago foi criada nesta fase.
- A migration e o seed estão versionados, mas ainda precisam ser aplicados num projeto Supabase real.
- A logo oficial continua embutida no protótipo. Na página inicial nova, a marca aparece em texto preto porque o arquivo isolado da logo não estava no repositório.
- Fotos oficiais e estoque real seguem pendentes da dona.

## Próxima fase

Vitrine lendo do Supabase: home, categorias, busca, página da peça, cor, tamanho e selo da mais vendida.
