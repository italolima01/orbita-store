export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled";

export type DeliveryMethod = "fortaleza_uber" | "other_city_excursion";
export type PaymentMethod = "pix" | "card";

export interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  detail: string | null;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  image_url: string | null;
  image_alt: string | null;
  sold_count: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  color_name: string;
  color_hex: string | null;
  size: string;
  stock: number;
  created_at: string;
  updated_at: string;
}
