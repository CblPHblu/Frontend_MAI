import type { Book, CartLine } from './types';

export function addBook(cart: CartLine[], book: Book, quantity: number): CartLine[] {
  if (!book.inStock || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) return cart;
  const existing = cart.find(line => line.productId === book.id);
  return existing ? cart.map(line => line.productId === book.id ? { ...line, quantity: Math.min(10, line.quantity + quantity) } : line) : [...cart, { productId: book.id, quantity }];
}

export function changeQuantity(cart: CartLine[], book: Book | undefined, productId: string, quantity: number): CartLine[] {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) return cart;
  return cart.map(line => line.productId === productId && (book?.inStock || quantity <= line.quantity) ? { ...line, quantity } : line);
}

export function removeBook(cart: CartLine[], productId: string): CartLine[] {
  return cart.filter(line => line.productId !== productId);
}

export function cartDetails(cart: CartLine[], books: readonly Book[]) {
  return cart.map(line => ({ ...line, book: books.find(book => book.id === line.productId) }));
}

export function cartTotals(cart: CartLine[], books: readonly Book[]) {
  return cartDetails(cart, books).reduce((total, line) => {
    const price = line.book?.price ?? 0;
    const original = Math.max(price, line.book?.oldPrice ?? price);
    return {
      count: total.count + line.quantity,
      subtotal: total.subtotal + original * line.quantity,
      discount: total.discount + (original - price) * line.quantity,
      payable: total.payable + price * line.quantity,
      blocked: total.blocked || !line.book?.inStock,
    };
  }, { count: 0, subtotal: 0, discount: 0, payable: 0, blocked: false });
}

export function decreaseBook(cart: CartLine[], productId: string): CartLine[] {
  return cart.flatMap(line => line.productId !== productId ? [line] : line.quantity > 1 ? [{ ...line, quantity: line.quantity - 1 }] : []);
}
