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
