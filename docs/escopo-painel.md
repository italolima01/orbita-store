# Órbita Store — escopo do painel administrativo

Desenhado em 22/12/2026 para validação. Objetivo: a dona opera a loja sozinha no dia a dia, sem depender do Italo para trocar preço, foto ou produto. O painel é uma área separada da loja (`/admin`), com login só dela e visual de ferramenta de trabalho — denso e direto, diferente da vitrine que a cliente vê.

## Princípios

- **Só o que ela usa toda semana.** Cada função a mais é um lugar para ela se perder ou quebrar algo.
- **Nada destrutivo sem confirmação.** Excluir produto pede confirmação e, se ele já vendeu, vira apenas desativar (o histórico do pedido não pode sumir).
- **Tudo que ela salva aparece na loja na hora**, com pré-visualização antes de publicar quando for vitrine.
- **Celular primeiro.** Ela provavelmente vai operar pelo telefone; o painel precisa funcionar bem em tela pequena, com alvos de toque grandes.
- **Fora do painel dela:** gateway de pagamento, taxas, domínio, integrações e configurações técnicas. Isso fica com o Italo.

## Acesso

- Login com e-mail e senha, recuperação de senha por e-mail.
- Sessão com expiração por inatividade e botão Sair visível.
- Um único papel no começo: **dona** (acesso total ao painel). Papel de ajudante (só pedidos e estoque) fica para depois, se ela tiver alguém ajudando.
- Registro simples de alterações: quem mudou o quê e quando (preço, estoque, status de pedido), para desfazer engano e auditar.

## Módulos da primeira versão

### 1. Resumo (tela inicial)
- Vendas de hoje e da semana, pedidos aguardando envio, produtos com estoque baixo.
- Atalhos: novo produto, pedidos pendentes, ver a loja.

### 2. Produtos
- Lista com foto, nome, preço, estoque total, status (ativo/rascunho/esgotado) e busca.
- Cadastro/edição: nome, descrição curta, categoria, preço, preço riscado (desconto), fotos (subir do celular, ordenar, escolher a principal), cores com estoque por cor, tamanho único ou tamanhos, tabela de medidas, peso/dimensões para frete, ativo ou rascunho.
- Duplicar produto (peça parecida vira cópia editável — evita o problema dos 3 anúncios da mesma blusa).
- Ajuste rápido de preço e estoque direto na lista, sem abrir o produto.

### 3. Pedidos
- Lista com número, cliente, itens, total, forma de pagamento e status: aguardando pagamento, pago, enviado, entregue, cancelado.
- Detalhe do pedido: itens e cores, endereço de entrega, contato (WhatsApp clicável), histórico de status.
- Ações: marcar como enviado informando código de rastreio, cancelar com motivo, reenviar confirmação para a cliente.
- Aviso de pedido novo (e-mail e, se possível, notificação no celular).

### 4. Promoções
- Cupons: código, valor ou percentual, pedido mínimo, validade, ativar/desativar (ex.: R$ 10 acima de R$ 60).
- Desconto no Pix (percentual) e frete grátis acima de um valor — ligar/desligar e ajustar o número, sem mexer em código.

### 5. Vitrine
- Peça em destaque da home (a heroína), banner principal (foto e texto) e ordem das categorias.
- Faixa de benefício do topo (texto do frete grátis/cupom).
- Pré-visualização no celular antes de publicar.

### 6. Clientes (somente leitura)
- Lista de quem comprou, com pedidos e contato. Sem edição — serve para ela chamar no WhatsApp e reconhecer cliente recorrente.

### 7. Configurações da loja (o básico)
- Nome, logo, WhatsApp de atendimento, Instagram/TikTok, texto de troca e devolução, prazo de postagem.
- Nada de pagamento, frete calculado ou integrações aqui — isso é configuração técnica do Italo.

## Fora da primeira versão

- Relatórios avançados e gráficos (o resumo cobre o começo).
- Nota fiscal automática, etiqueta de envio integrada, cálculo de frete por transportadora (começa com frete grátis/fixo configurado).
- Múltiplos usuários e permissões finas.
- Blog, páginas institucionais editáveis além de troca/devolução, SEO avançado.
- Recuperação de carrinho abandonado e e-mail marketing.

## Como isso se traduz em construção

Se a loja for **site próprio**, o painel pede, por trás das telas:

- Autenticação com sessão segura e recuperação de senha.
- Endpoints protegidos de produtos, pedidos, cupons, vitrine e configurações — nenhum dado de pedido ou cliente exposto sem login.
- Upload e tratamento de imagem (redimensionar/comprimir foto de celular, senão a loja fica lenta).
- Estoque por variação (cor) com baixa automática na venda paga e alerta de estoque baixo.
- Webhook do gateway para confirmar pagamento e mudar o status do pedido sozinho.
- Backup e registro de alterações.

Se a loja for **plataforma pronta (Nuvemshop)**, tudo isso já existe — o trabalho vira configurar, cadastrar os produtos e treinar a dona. É por isso que o painel é o argumento mais forte da plataforma para o tamanho atual dela.

## Teste de validação com ela

Antes de construir de verdade, ela testa no protótipo:

1. Cadastrar uma peça nova com foto, preço e cores — e ver na vitrine.
2. Mudar o preço da Blusa Borboleta e zerar o estoque de uma cor.
3. Abrir um pedido pago, marcar como enviado com rastreio.
4. Criar um cupom novo.

Se ela fizer os quatro sem ajuda, o desenho está certo. Se travar em algum, simplifica ali antes de codar.
