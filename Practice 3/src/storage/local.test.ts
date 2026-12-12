import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { readCart, readOrders, storageKeys, writeCart, writeOrders } from './local';
import type { Order } from '../domain/types';

beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => { data.set(key, value); },
  });
});
afterEach(() => { vi.unstubAllGlobals(); });

test('пустое хранилище возвращает пустые массивы', () => {
  expect(readCart()).toEqual([]);
  expect(readOrders()).toEqual([]);
});
test('корзина сохраняется и читается обратно', () => {
  const cart = [{ productId: 'a', quantity: 2 }];
  writeCart(cart);
  expect(readCart()).toEqual(cart);
  expect(JSON.parse(localStorage.getItem(storageKeys.cart) ?? 'null')).toEqual(cart);
});
test('битый JSON не приводит к исключению', () => {
  localStorage.setItem(storageKeys.cart, 'broken');
  localStorage.setItem(storageKeys.orders, 'broken');
  expect(readCart()).toEqual([]);
  expect(readOrders()).toEqual([]);
});
test('неверное количество в корзине отклоняется', () => {
  localStorage.setItem(storageKeys.cart, '[{"productId":"a","quantity":11}]');
  expect(readCart()).toEqual([]);
});
test('заказ сохраняется со снимком данных', () => {
  const order: Order = { id: '1', date: '2026-12-12T12:00:00.000Z', customer: { name: 'Иван', email: 'ivan@example.com', phone: '+79991234567', method: 'pickup', comment: '' }, lines: [{ productId: 'a', title: 'Книга', author: 'Автор', unitPrice: 800, quantity: 2 }], total: 1600 };
  writeOrders([order]);
  expect(readOrders()).toEqual([order]);
});
test('неверная форма истории отклоняется', () => {
  localStorage.setItem(storageKeys.orders, '[{"id":"1"}]');
  expect(readOrders()).toEqual([]);
});
