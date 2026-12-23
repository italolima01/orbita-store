-- Carga inicial da Órbita Store.
-- Catálogo e histórico de vendidos vieram do protótipo validado.
-- Estoques abaixo são de exemplo e precisam ser substituídos pelos reais.
-- Fotos oficiais ainda não foram enviadas, por isso image_url fica nulo.

insert into public.categories (name, slug, sort_order)
values
  ('Blusas', 'blusas', 1),
  ('Vestidos', 'vestidos', 2)
on conflict (slug) do update
set name = excluded.name,
    sort_order = excluded.sort_order,
    is_active = true;

insert into public.products (
  category_id, slug, name, detail, description, price, compare_at_price,
  image_alt, sold_count, is_active, created_at
)
select c.id, p.slug, p.name, p.detail, p.description, p.price,
       p.compare_at_price, p.image_alt, p.sold_count, true,
       now() - make_interval(days => p.created_days_ago)
from (
  values
    ('blusas', 'blusa-borboleta-ombro-unico', 'Blusa Borboleta ombro único',
     'Detalhe de palmeira · ombro único',
     'Ombro único assimétrico com detalhe de palmeira e babado na barra que marca a cintura. Tamanho único. Confira a tabela de medidas antes de fechar.',
     34.99::numeric, 65.00::numeric,
     'Modelo vestindo a Blusa Borboleta vermelha de ombro único com babado na barra', 103, 96),
    ('blusas', 'blusa-batinha-regata-com-babado', 'Blusa Batinha regata com babado',
     'Babado flare',
     'Batinha regata com babado flare na barra, soltinha no corpo e com a cintura desenhada pelo babado.',
     39.90::numeric, null::numeric,
     'Modelo vestindo blusa regata com babado na barra', 35, 64),
    ('vestidos', 'vestido-de-veludo-vermelho', 'Vestido de Veludo vermelho',
     'Detalhes brilhantes',
     'Veludo vermelho com detalhes luminosos na gola. Peça para ocasiões especiais.',
     35.00::numeric, 55.00::numeric,
     'Modelo vestindo vestido curto de veludo vermelho com detalhe brilhante na gola', 10, 45),
    ('blusas', 'blusa-vermelha-com-babado', 'Blusa vermelha com babado',
     'Regata com babado', null,
     23.99::numeric, 42.00::numeric, null, 5, 18),
    ('blusas', 'camiseta-vermelha-laco-no-ombro', 'Camiseta vermelha laço no ombro',
     'Manga curta', null,
     31.99::numeric, 34.62::numeric, null, 3, 37),
    ('blusas', 'blusa-decote-quadrado', 'Blusa decote quadrado',
     'Poliamida premium', null,
     24.99::numeric, null::numeric, null, 3, 4),
    ('blusas', 'blusa-ombro-unico-com-babado', 'Blusa ombro único com babado',
     'Assimétrica', null,
     34.62::numeric, null::numeric, null, 3, 11),
    ('blusas', 'camiseta-detalhe-no-pescoco', 'Camiseta detalhe no pescoço',
     'Manga curta', null,
     25.60::numeric, null::numeric, null, 3, 26)
) as p(category_slug, slug, name, detail, description, price,
       compare_at_price, image_alt, sold_count, created_days_ago)
join public.categories c on c.slug = p.category_slug
on conflict (slug) do update
set category_id = excluded.category_id,
    name = excluded.name,
    detail = excluded.detail,
    description = excluded.description,
    price = excluded.price,
    compare_at_price = excluded.compare_at_price,
    image_alt = excluded.image_alt,
    sold_count = excluded.sold_count,
    is_active = true;

-- Variantes iniciais: tamanho Único, como no catálogo atual.
-- ATENÇÃO: estoques de exemplo, iguais aos do protótipo.
insert into public.product_variants (product_id, color_name, color_hex, size, stock)
select p.id, v.color_name, v.color_hex, 'Único', v.example_stock
from (
  values
    ('blusa-borboleta-ombro-unico', 'Preto', '#171717', 12),
    ('blusa-borboleta-ombro-unico', 'Branca', '#ffffff', 8),
    ('blusa-borboleta-ombro-unico', 'Roxo', '#6d28a8', 5),
    ('blusa-borboleta-ombro-unico', 'Lilás', '#c084e8', 3),
    ('blusa-borboleta-ombro-unico', 'Azul', '#1d4ed8', 6),
    ('blusa-borboleta-ombro-unico', 'Vermelho', '#c8102e', 2),
    ('blusa-batinha-regata-com-babado', 'Cor da foto', '#26241f', 9),
    ('vestido-de-veludo-vermelho', 'Vermelho', '#a30f24', 4),
    ('blusa-vermelha-com-babado', 'Vermelho', '#b01e2e', 7),
    ('camiseta-vermelha-laco-no-ombro', 'Vermelho', '#b01e2e', 6),
    ('blusa-decote-quadrado', 'Cor da foto', '#171717', 11),
    ('blusa-ombro-unico-com-babado', 'Cor da foto', '#e8a7b8', 5),
    ('camiseta-detalhe-no-pescoco', 'Cor da foto', '#f2efe9', 8)
) as v(product_slug, color_name, color_hex, example_stock)
join public.products p on p.slug = v.product_slug
on conflict (product_id, color_name, size) do update
set color_hex = excluded.color_hex,
    stock = excluded.stock;

delete from public.coupons
where is_automatic
  and description = 'Cupom automático de exemplo do protótipo. Validar com a dona antes de vender.';

insert into public.coupons (
  code, description, discount_amount, minimum_subtotal, is_automatic, is_active
)
values (
  null,
  'Cupom automático de exemplo do protótipo. Validar com a dona antes de vender.',
  10.00,
  60.00,
  true,
  true
)
on conflict do nothing;

insert into public.store_settings (key, value, is_public, description)
values
  ('pix_discount_percent', '5'::jsonb, true,
   'Desconto no Pix, aplicado só depois da escolha do Pix. Validar com a dona.'),
  ('card_installments', '3'::jsonb, true,
   'Parcelas sem juros no cartão. Validar com a dona.'),
  ('delivery_fortaleza_text', '"Entrega em Fortaleza por Uber, combinamos pelo WhatsApp."'::jsonb, true,
   'Texto público de entrega em Fortaleza.'),
  ('delivery_other_city_text', '"Outra cidade por excursão, combinamos pelo WhatsApp."'::jsonb, true,
   'Texto público de entrega para outra cidade.'),
  ('featured_product_slug', '"blusa-borboleta-ombro-unico"'::jsonb, true,
   'Peça em destaque inicial.')
on conflict (key) do update
set value = excluded.value,
    is_public = excluded.is_public,
    description = excluded.description;
