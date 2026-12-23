import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { localCatalog } from "./local-catalog";
import type { Catalog, StoreProduct } from "./types";

/**
 * Camada de dados da vitrine.
 * Com NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY
 * configuradas, lê categorias, produtos ativos e variantes do
 * Supabase. Sem elas, usa a carga local equivalente ao seed,
 * para desenvolvimento e CI. A origem vai em catalog.source e
 * aparece no rodapé, para ninguém confundir exemplo com dado real.
 */
export async function getCatalog(): Promise<Catalog> {
  if (!isSupabaseConfigured) return localCatalog();
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return localCatalog();

  const [categoriesResult, productsResult, variantsResult] = await Promise.all([
    supabase.from("categories").select("id,name,slug,sort_order").eq("is_active", true).order("sort_order"),
    supabase
      .from("products")
      .select("id,category_id,slug,name,detail,description,price,compare_at_price,image_url,image_alt,sold_count,is_active,created_at")
      .eq("is_active", true),
    supabase.from("product_variants").select("id,product_id,color_name,color_hex,size,stock"),
  ]);

  if (categoriesResult.error || productsResult.error || variantsResult.error) {
    throw new Error("Não foi possível carregar a vitrine do Supabase.");
  }

  const categories = (categoriesResult.data ?? []).map((row) => ({
    id: row.id as string,
    name: row.name as string,
    slug: row.slug as string,
    sortOrder: row.sort_order as number,
  }));
  const categoryById = new Map(categories.map((category) => [category.id, category]));

  const products: StoreProduct[] = (productsResult.data ?? []).map((row) => {
    const category = categoryById.get(row.category_id as string);
    return {
      id: row.id as string,
      slug: row.slug as string,
      name: row.name as string,
      detail: (row.detail as string | null) ?? null,
      description: (row.description as string | null) ?? null,
      categorySlug: category?.slug ?? "",
      categoryName: category?.name ?? "",
      price: Number(row.price),
      compareAtPrice: row.compare_at_price == null ? null : Number(row.compare_at_price),
      imageUrl: (row.image_url as string | null) ?? null,
      imageAlt: (row.image_alt as string | null) ?? null,
      soldCount: row.sold_count as number,
      isActive: row.is_active as boolean,
      createdAt: row.created_at as string,
      variants: (variantsResult.data ?? [])
        .filter((variant) => variant.product_id === row.id)
        .map((variant) => ({
          id: variant.id as string,
          colorName: variant.color_name as string,
          colorHex: (variant.color_hex as string | null) ?? null,
          size: variant.size as string,
          stock: variant.stock as number,
        })),
    };
  });

  return { categories, products, source: "supabase" };
}

export async function getProductBySlug(slug: string): Promise<{ product: StoreProduct | null; source: Catalog["source"] }> {
  const catalog = await getCatalog();
  return {
    product: catalog.products.find((product) => product.slug === slug) ?? null,
    source: catalog.source,
  };
}
