export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
}

export interface StoreVariant {
  id: string;
  colorName: string;
  colorHex: string | null;
  size: string;
  stock: number;
}

export interface StoreProduct {
  id: string;
  slug: string;
  name: string;
  detail: string | null;
  description: string | null;
  categorySlug: string;
  categoryName: string;
  price: number;
  compareAtPrice: number | null;
  imageUrl: string | null;
  imageAlt: string | null;
  soldCount: number;
  isActive: boolean;
  createdAt: string;
  variants: StoreVariant[];
}

export type CatalogSource = "supabase" | "local";

export interface Catalog {
  categories: StoreCategory[];
  products: StoreProduct[];
  source: CatalogSource;
}
