import type { StoreProduct } from "./types";

export declare function discountPercent(price: number, compareAtPrice: number | null | undefined): number;
export declare function isNewProduct(createdAt: string | Date, now?: Date): boolean;
export interface SellableProduct { isActive: boolean; soldCount: number; createdAt: string | Date }
export declare function bestSeller<T extends SellableProduct>(products: T[]): T | null;
export declare function normalizeText(value: unknown): string;
export declare function totalStock(product: StoreProduct): number;
export declare function filterProducts(
  products: StoreProduct[],
  options?: { filter?: string; search?: string; now?: Date },
): StoreProduct[];
