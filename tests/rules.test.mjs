import assert from 'node:assert/strict';
import test from 'node:test';
import { bestSeller, discountPercent, isNewProduct } from '../src/lib/store/rules.mjs';

test('desconto usa preço e preço riscado com arredondamento', () => {
  assert.equal(discountPercent(35, 55), 36);
  assert.equal(discountPercent(34.99, 65), 46);
  assert.equal(discountPercent(39.9, null), 0);
});

test('novidade vale por 30 dias', () => {
  const now = new Date('2026-12-23T12:00:00Z');
  assert.equal(isNewProduct('2026-12-01T12:00:00Z', now), true);
  assert.equal(isNewProduct('2026-11-01T12:00:00Z', now), false);
});

test('mais vendida ignora peça inativa e desempata pela mais antiga', () => {
  const products = [
    { id: 'nova', isActive: true, soldCount: 10, createdAt: '2026-12-20' },
    { id: 'antiga', isActive: true, soldCount: 10, createdAt: '2026-10-01' },
    { id: 'inativa', isActive: false, soldCount: 99, createdAt: '2026-01-01' },
  ];
  assert.equal(bestSeller(products).id, 'antiga');
});

import { filterProducts, normalizeText } from '../src/lib/store/rules.mjs';

const catalogo = [
  { id: 'borboleta', isActive: true, soldCount: 103, createdAt: '2026-09-18', name: 'Blusa Borboleta', detail: 'Ombro único', categorySlug: 'blusas', categoryName: 'Blusas', variants: [{ stock: 2 }] },
  { id: 'vestido', isActive: true, soldCount: 10, createdAt: '2026-12-20', name: 'Vestido de Veludo', detail: 'Detalhes brilhantes', categorySlug: 'vestidos', categoryName: 'Vestidos', variants: [{ stock: 4 }] },
  { id: 'decote', isActive: true, soldCount: 3, createdAt: '2026-12-19', name: 'Blusa decote quadrado', detail: 'Poliamida', categorySlug: 'blusas', categoryName: 'Blusas', variants: [{ stock: 11 }] },
  { id: 'inativa', isActive: false, soldCount: 200, createdAt: '2026-12-22', name: 'Peça inativa', detail: null, categorySlug: 'blusas', categoryName: 'Blusas', variants: [{ stock: 1 }] },
];
const agora = new Date('2026-12-23T12:00:00Z');

test('mais vendida abre a vitrine e inativa fica fora', () => {
  const ids = filterProducts(catalogo, { now: agora }).map((p) => p.id);
  assert.equal(ids[0], 'borboleta');
  assert.equal(ids.includes('inativa'), false);
});

test('novidades mostra só últimos 30 dias, mais vendida primeiro se estiver nelas', () => {
  const ids = filterProducts(catalogo, { filter: 'novidades', now: agora }).map((p) => p.id);
  assert.deepEqual(ids, ['vestido', 'decote']);
});

test('mais vendidos ordena por vendidos', () => {
  const ids = filterProducts(catalogo, { filter: 'mais-vendidos', now: agora }).map((p) => p.id);
  assert.deepEqual(ids, ['borboleta', 'vestido', 'decote']);
});

test('filtro por categoria de roupa', () => {
  const ids = filterProducts(catalogo, { filter: 'vestidos', now: agora }).map((p) => p.id);
  assert.deepEqual(ids, ['vestido']);
});

test('busca sem acento encontra peça com acento', () => {
  assert.equal(normalizeText('Órbita'), 'orbita');
  const ids = filterProducts(catalogo, { search: 'ombro unico', now: agora }).map((p) => p.id);
  assert.deepEqual(ids, ['borboleta']);
});
