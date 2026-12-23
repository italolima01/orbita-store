# Órbita Store

Protótipo navegável do site da Órbita Store, loja de roupas femininas de Fortaleza. Instagram [@orbitastore26](https://www.instagram.com/orbitastore26) e TikTok Shop @orbitastorece.

O protótipo serve para validar o design e o funcionamento da loja com a dona antes de contratar plataforma, gateway de pagamento ou domínio. Ele roda inteiro no navegador, sem servidor e sem pagamento real.

## Como abrir

Abra o arquivo `index.html` no navegador. Não precisa instalar nada. As imagens estão embutidas no próprio arquivo.

## O que tem no protótipo

- Vitrine de moda feminina geral, sem nicho, com visual editorial na linha da Maria Filó: fundo marfim quente, títulos serifados em caixa baixa, hero de coleção e cards retos com foto protagonista.
- Logo oficial da loja, com fonte preta sobre o fundo do site.
- Navbar com Todas, Novidades, menu Categorias e Mais vendidos. Só as categorias de roupa ficam dentro do menu.
- Busca, página de produto com cor, tamanho e tabela de medidas, sacola por variação e checkout simulado.
- Pagamento simulado em Pix, com 5% de desconto aplicado só depois de escolher Pix, e cartão em até 3x sem juros. Boleto foi removido em 23/12/2026.
- Entrega combinada pelo WhatsApp: em Fortaleza por Uber e para outras cidades por excursão. O valor da entrega não entra no total do site e é confirmado antes do envio. Não há promessa de frete grátis.
- Painel da dona com login simulado: resumo, produtos, pedidos, promoções, vitrine, clientes somente leitura e configurações básicas. Cadastrar peça reflete na vitrine, cupom criado aplica no checkout e pedido do checkout entra no painel com baixa de estoque.
- Animações curtas de transição, entrada, hover e mini zoom nas fotos, desligadas ou mínimas para quem prefere menos movimento no aparelho.

## Regras da vitrine

- Novidades: peças cadastradas nos últimos 30 dias, da mais recente para a mais antiga. Peça nova entra na hora e sai sozinha depois de um mês.
- Mais vendidos: peças com venda, ordenadas pela quantidade vendida.
- A peça ativa com mais vendas recebe o selo Mais vendida e abre a vitrine em primeiro onde aparece. Se outra peça passar, selo e posição mudam sozinhos.
- Peça nova nasce com contador de vendidos zerado. As peças atuais carregam o histórico do TikTok, com a Blusa Borboleta em 103 vendidos. Manter esse histórico na loja real ou zerar na estreia ainda é decisão para validar com a dona.
- Compra confirmada em Pix ou cartão soma no contador pela quantidade. Cancelamento devolve a quantidade.
- Desconto: a dona preenche preço de venda e preço riscado. A porcentagem é calculada e aparece sobre a foto, com prévia ao vivo no cadastro. Sem preço riscado, sem selo.
- Estoque por combinação de cor e tamanho, nos tamanhos P, M, G, GG e Único. Combinação zerada aparece esgotada. Alerta de estoque baixo no painel: 3 peças ou menos.
- Categoria nova pode ser criada no painel e entra nos filtros. Categoria com peças não pode ser excluída.

## Limites do protótipo

- Pagamento é simulado. Nenhum dinheiro se move.
- Os dados vivem só na sessão do navegador. Recarregar volta ao estado inicial.
- Nenhuma foto de produto é oficial ainda. A Blusa Borboleta é um mock em alta qualidade e as demais fotos são ilustrativas, aguardando as fotos da dona.
- Os estoques iniciais são números de exemplo. O estoque real por cor e tamanho ainda não foi levantado.
- Upload real de foto e leitor de tela real não foram exercitados.

## Documentação

- [Decisões e pendências](docs/decisoes-e-pendencias.md)
- [Catálogo levantado no TikTok Shop](docs/catalogo-tiktok.md)
- [Escopo do painel da dona](docs/escopo-painel.md)
- [Roteiro de validação com a dona](docs/validacao.md)

## Estado em 23/12/2026

A dona recebeu o protótipo e pediu um visual mais parecido com o site da Maria Filó. O redesign foi aplicado e segue em iteração com ela. Pendentes: aprovação final do design, parcelamento sem juros, domínio próprio, fotos oficiais e estoque real.
