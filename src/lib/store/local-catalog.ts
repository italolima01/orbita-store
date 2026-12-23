import type { Catalog, StoreProduct } from "./types";

/**
 * Carga local equivalente a supabase/seed.sql.
 * Usada só enquanto não há projeto Supabase configurado, para
 * desenvolvimento e CI. Estoques são de exemplo e fotos oficiais
 * ainda não foram enviadas. Não é dado real da loja.
 */

function daysAgo(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

type SeedProduct = Omit<StoreProduct, "id" | "createdAt" | "isActive" | "imageUrl" | "variants"> & {
  createdDaysAgo: number;
  variants: Array<{ colorName: string; colorHex: string; stock: number }>;
};

const seed: SeedProduct[] = [
  {
    slug: "blusa-borboleta-ombro-unico",
    name: "Blusa Borboleta ombro único",
    detail: "Detalhe de palmeira · ombro único",
    description:
      "Ombro único assimétrico com detalhe de palmeira e babado na barra que marca a cintura. Tamanho único. Confira a tabela de medidas antes de fechar.",
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 34.99,
    compareAtPrice: 65,
    imageAlt: "Modelo vestindo a Blusa Borboleta vermelha de ombro único com babado na barra",
    soldCount: 103,
    createdDaysAgo: 96,
    variants: [
      { colorName: "Preto", colorHex: "#171717", stock: 12 },
      { colorName: "Branca", colorHex: "#ffffff", stock: 8 },
      { colorName: "Roxo", colorHex: "#6d28a8", stock: 5 },
      { colorName: "Lilás", colorHex: "#c084e8", stock: 3 },
      { colorName: "Azul", colorHex: "#1d4ed8", stock: 6 },
      { colorName: "Vermelho", colorHex: "#c8102e", stock: 2 },
    ],
  },
  {
    slug: "blusa-batinha-regata-com-babado",
    name: "Blusa Batinha regata com babado",
    detail: "Babado flare",
    description: "Batinha regata com babado flare na barra, soltinha no corpo e com a cintura desenhada pelo babado.",
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 39.9,
    compareAtPrice: null,
    imageAlt: "Modelo vestindo blusa regata com babado na barra",
    soldCount: 35,
    createdDaysAgo: 64,
    variants: [{ colorName: "Cor da foto", colorHex: "#26241f", stock: 9 }],
  },
  {
    slug: "vestido-de-veludo-vermelho",
    name: "Vestido de Veludo vermelho",
    detail: "Detalhes brilhantes",
    description: "Veludo vermelho com detalhes luminosos na gola. Peça para ocasiões especiais.",
    categorySlug: "vestidos",
    categoryName: "Vestidos",
    price: 35,
    compareAtPrice: 55,
    imageAlt: "Modelo vestindo vestido curto de veludo vermelho com detalhe brilhante na gola",
    soldCount: 10,
    createdDaysAgo: 45,
    variants: [{ colorName: "Vermelho", colorHex: "#a30f24", stock: 4 }],
  },
  {
    slug: "blusa-vermelha-com-babado",
    name: "Blusa vermelha com babado",
    detail: "Regata com babado",
    description: null,
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 23.99,
    compareAtPrice: 42,
    imageAlt: null,
    soldCount: 5,
    createdDaysAgo: 18,
    variants: [{ colorName: "Vermelho", colorHex: "#b01e2e", stock: 7 }],
  },
  {
    slug: "camiseta-vermelha-laco-no-ombro",
    name: "Camiseta vermelha laço no ombro",
    detail: "Manga curta",
    description: null,
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 31.99,
    compareAtPrice: 34.62,
    imageAlt: null,
    soldCount: 3,
    createdDaysAgo: 37,
    variants: [{ colorName: "Vermelho", colorHex: "#b01e2e", stock: 6 }],
  },
  {
    slug: "blusa-decote-quadrado",
    name: "Blusa decote quadrado",
    detail: "Poliamida premium",
    description: null,
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 24.99,
    compareAtPrice: null,
    imageAlt: null,
    soldCount: 3,
    createdDaysAgo: 4,
    variants: [{ colorName: "Cor da foto", colorHex: "#171717", stock: 11 }],
  },
  {
    slug: "blusa-ombro-unico-com-babado",
    name: "Blusa ombro único com babado",
    detail: "Assimétrica",
    description: null,
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 34.62,
    compareAtPrice: null,
    imageAlt: null,
    soldCount: 3,
    createdDaysAgo: 11,
    variants: [{ colorName: "Cor da foto", colorHex: "#e8a7b8", stock: 5 }],
  },
  {
    slug: "camiseta-detalhe-no-pescoco",
    name: "Camiseta detalhe no pescoço",
    detail: "Manga curta",
    description: null,
    categorySlug: "blusas",
    categoryName: "Blusas",
    price: 25.6,
    compareAtPrice: null,
    imageAlt: null,
    soldCount: 3,
    createdDaysAgo: 26,
    variants: [{ colorName: "Cor da foto", colorHex: "#f2efe9", stock: 8 }],
  },
];

export function localCatalog(): Catalog {
  return {
    source: "local",
    categories: [
      { id: "local-blusas", name: "Blusas", slug: "blusas", sortOrder: 1 },
      { id: "local-vestidos", name: "Vestidos", slug: "vestidos", sortOrder: 2 },
    ],
    products: seed.map((product) => ({
      ...product,
      id: `local-${product.slug}`,
      isActive: true,
      imageUrl: null,
      createdAt: daysAgo(product.createdDaysAgo),
      variants: product.variants.map((variant) => ({
        id: `local-${product.slug}-${variant.colorName}`,
        colorName: variant.colorName,
        colorHex: variant.colorHex,
        size: "Único",
        stock: variant.stock,
      })),
    })),
  };
}
