import type { CartLine } from '../domain/types';

export const storageKeys = { cart: 'filkina.cart', orders: 'filkina.orders' };

function isCartLine(value: unknown): value is CartLine {
  return typeof value === 'object' && value !== null &&
    'productId' in value && typeof value.productId === 'string' && value.productId.length > 0 &&
    'quantity' in value && typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) && value.quantity >= 1 && value.quantity <= 10;
}

export function readCart(): CartLine[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKeys.cart) ?? '[]');
    if (!Array.isArray(value) || !value.every(isCartLine)) return [];
    if (new Set(value.map(line => line.productId)).size !== value.length) return [];
    return value.map(({ productId, quantity }) => ({ productId, quantity }));
  } catch { return []; }
}

export function writeCart(cart: CartLine[]): void {
  localStorage.setItem(storageKeys.cart, JSON.stringify(cart));
}
