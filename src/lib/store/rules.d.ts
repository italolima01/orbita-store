export declare function discountPercent(price: number, compareAtPrice: number | null | undefined): number;
export declare function isNewProduct(createdAt: string | Date, now?: Date): boolean;
export interface SellableProduct { isActive: boolean; soldCount: number; createdAt: string | Date }
export declare function bestSeller<T extends SellableProduct>(products: T[]): T | null;
