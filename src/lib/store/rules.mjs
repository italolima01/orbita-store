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
