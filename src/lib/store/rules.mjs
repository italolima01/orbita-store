export function discountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round((1 - price / compareAtPrice) * 100);
}

export function isNewProduct(createdAt, now = new Date()) {
  const created = new Date(createdAt).getTime();
  const ageMs = now.getTime() - created;
  return ageMs >= 0 && ageMs <= 30 * 24 * 60 * 60 * 1000;
}

export function bestSeller(products) {
  return [...products]
    .filter((product) => product.isActive)
    .sort((a, b) => b.soldCount - a.soldCount || new Date(a.createdAt) - new Date(b.createdAt))[0] ?? null;
}

export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function totalStock(product) {
  return product.variants.reduce((sum, variant) => sum + variant.stock, 0);
}

/**
 * Filtra e ordena a vitrine.
 * filter: "todas" | "novidades" | "mais-vendidos" | slug de categoria de roupa.
 * A mais vendida ativa abre o resultado quando aparece nele.
 */
export function filterProducts(products, { filter = "todas", search = "", now = new Date() } = {}) {
  const term = normalizeText(search);
  let result = products.filter((product) => product.isActive);

  if (filter === "novidades") {
    result = result.filter((product) => isNewProduct(product.createdAt, now));
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (filter === "mais-vendidos") {
    result = result.filter((product) => product.soldCount > 0);
    result.sort((a, b) => b.soldCount - a.soldCount || new Date(a.createdAt) - new Date(b.createdAt));
  } else if (filter !== "todas") {
    result = result.filter((product) => product.categorySlug === filter);
  }

  if (term) {
    result = result.filter((product) =>
      normalizeText(`${product.name} ${product.detail ?? ""} ${product.categoryName}`).includes(term),
    );
  }

  const top = bestSeller(products);
  if (top) {
    const index = result.findIndex((product) => product.id === top.id);
    if (index > 0) {
      const [item] = result.splice(index, 1);
      result.unshift(item);
    }
  }
  return result;
}
