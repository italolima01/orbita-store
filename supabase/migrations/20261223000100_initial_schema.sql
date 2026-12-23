-- Órbita Store: schema inicial da loja real.
-- Fase 1, estrutura. Pagamento real entra na fase 4.

create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(trim(name)) > 0),
  detail text,
  description text,
  price numeric(10,2) not null check (price > 0),
  compare_at_price numeric(10,2),
  image_url text,
  image_alt text,
  sold_count integer not null default 0 check (sold_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_compare_at_price_greater_than_price
    check (compare_at_price is null or compare_at_price > price)
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  color_name text not null check (length(trim(color_name)) > 0),
  color_hex text check (color_hex is null or color_hex ~ '^#[0-9A-Fa-f]{6}$'),
  size text not null check (length(trim(size)) > 0),
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, color_name, size)
);

create table public.coupons (
  id uuid primary key default gen_random_uuid(),
  code text unique,
  description text,
  discount_amount numeric(10,2) not null check (discount_amount > 0),
  minimum_subtotal numeric(10,2) not null default 0 check (minimum_subtotal >= 0),
  is_automatic boolean not null default false,
  is_active boolean not null default true,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint coupons_code_required_when_not_automatic
    check (is_automatic or length(trim(coalesce(code, ''))) > 0),
  constraint coupons_valid_period
    check (starts_at is null or ends_at is null or ends_at > starts_at)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (length(trim(customer_name)) > 0),
  customer_email text,
  customer_whatsapp text not null check (length(trim(customer_whatsapp)) > 0),
  delivery_method text not null
    check (delivery_method in ('fortaleza_uber', 'other_city_excursion')),
  address_line text,
  address_number text,
  neighborhood text,
  city text not null,
  state char(2) not null,
  postal_code text,
  payment_method text not null check (payment_method in ('pix', 'card')),
  payment_provider text,
  payment_provider_id text,
  status text not null default 'pending_payment'
    check (status in ('pending_payment', 'paid', 'shipped', 'delivered', 'cancelled')),
  subtotal numeric(10,2) not null check (subtotal >= 0),
  discount_amount numeric(10,2) not null default 0 check (discount_amount >= 0),
  total numeric(10,2) not null check (total >= 0),
  paid_at timestamptz,
  shipped_at timestamptz,
  delivered_at timestamptz,
  cancelled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_discount_not_greater_than_subtotal
    check (discount_amount <= subtotal),
  constraint orders_total_matches_subtotal_minus_discount
    check (total = subtotal - discount_amount)
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  color_name text not null,
  size text not null,
  quantity integer not null check (quantity > 0),
  unit_price numeric(10,2) not null check (unit_price > 0),
  created_at timestamptz not null default now()
);

create table public.store_settings (
  key text primary key check (key ~ '^[a-z0-9_]+$'),
  value jsonb not null,
  is_public boolean not null default false,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index categories_active_sort_idx
  on public.categories (is_active, sort_order, name);
create index products_category_active_idx
  on public.products (category_id, is_active);
create index products_active_created_idx
  on public.products (is_active, created_at desc);
create index products_active_sold_idx
  on public.products (is_active, sold_count desc, created_at asc);
create index product_variants_product_idx
  on public.product_variants (product_id);
create index coupons_active_code_idx
  on public.coupons (is_active, code);
create index orders_status_created_idx
  on public.orders (status, created_at desc);
create index orders_payment_provider_idx
  on public.orders (payment_provider, payment_provider_id);
create index order_items_order_idx
  on public.order_items (order_id);
create index order_items_product_idx
  on public.order_items (product_id);

create trigger categories_set_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();
create trigger products_set_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();
create trigger product_variants_set_updated_at
  before update on public.product_variants
  for each row execute function public.set_updated_at();
create trigger coupons_set_updated_at
  before update on public.coupons
  for each row execute function public.set_updated_at();
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();
create trigger store_settings_set_updated_at
  before update on public.store_settings
  for each row execute function public.set_updated_at();

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.coupons enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.store_settings enable row level security;

-- Leitura pública: só o que a vitrine precisa mostrar.
create policy "categories are publicly readable when active"
  on public.categories for select
  to anon, authenticated
  using (is_active);

create policy "products are publicly readable when active"
  on public.products for select
  to anon, authenticated
  using (is_active);

create policy "variants are publicly readable for active products"
  on public.product_variants for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.products
      where products.id = product_variants.product_id
        and products.is_active
    )
  );

create policy "public store settings are publicly readable"
  on public.store_settings for select
  to anon, authenticated
  using (is_public);

-- Escrita e dados privados: somente usuário autenticado.
-- Na operação inicial, a única conta autenticada deve ser a da dona.
-- Pedidos criados pelo checkout passarão pelo servidor na fase 4.
create policy "authenticated users manage categories"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users manage products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users manage variants"
  on public.product_variants for all
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users manage coupons"
  on public.coupons for all
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users manage orders"
  on public.orders for all
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users manage order items"
  on public.order_items for all
  to authenticated
  using (true)
  with check (true);

create policy "authenticated users manage store settings"
  on public.store_settings for all
  to authenticated
  using (true)
  with check (true);
