import type { CartLine, Customer, Order, OrderLine } from '../domain/types';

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

function isCustomer(value: unknown): value is Customer {
  if (typeof value !== 'object' || value === null) return false;
  return 'name' in value && typeof value.name === 'string' &&
    'email' in value && typeof value.email === 'string' &&
    'phone' in value && typeof value.phone === 'string' &&
    'comment' in value && typeof value.comment === 'string' &&
    'method' in value && (value.method === 'pickup' || (value.method === 'delivery' &&
      'city' in value && typeof value.city === 'string' && 'address' in value && typeof value.address === 'string'));
}
function isOrderLine(value: unknown): value is OrderLine {
  return isCartLine(value) && 'title' in value && typeof value.title === 'string' &&
    'author' in value && typeof value.author === 'string' && 'unitPrice' in value &&
    typeof value.unitPrice === 'number' && Number.isFinite(value.unitPrice) && value.unitPrice >= 0;
}
function isOrder(value: unknown): value is Order {
  return typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'string' && value.id.length > 0 &&
    'date' in value && typeof value.date === 'string' && Number.isFinite(Date.parse(value.date)) &&
    'customer' in value && isCustomer(value.customer) && 'lines' in value &&
    Array.isArray(value.lines) && value.lines.length > 0 && value.lines.every(isOrderLine) &&
    'total' in value && typeof value.total === 'number' && Number.isFinite(value.total) &&
    value.total === value.lines.reduce((sum: number, line: OrderLine) => sum + line.unitPrice * line.quantity, 0);
}
export function readOrders(): Order[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKeys.orders) ?? '[]');
    if (!Array.isArray(value) || !value.every(isOrder)) return [];
    if (new Set(value.map(order => order.id)).size !== value.length) return [];
    return value;
  } catch { return []; }
}
export function writeOrders(orders: Order[]): void {
  localStorage.setItem(storageKeys.orders, JSON.stringify(orders));
}
