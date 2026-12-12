import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Book, CartLine } from '../domain/types';
import { addBook, changeQuantity, removeBook, decreaseBook, cartTotals } from '../domain/cart';
import { readCart, writeCart } from '../storage/local';
import { books } from '../storage/catalog';

interface CartState {
  cart: CartLine[];
  add: (book: Book, quantity: number) => void;
  change: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  decrease: (productId: string) => void;
  clear: () => void;
  totals: ReturnType<typeof cartTotals>;
}

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState(readCart);
  useEffect(() => { writeCart(cart); }, [cart]);
  const value: CartState = {
    cart,
    add: (book, quantity) => setCart(previous => addBook(previous, book, quantity)),
    change: (productId, quantity) => setCart(previous => changeQuantity(previous, books.find(book => book.id === productId), productId, quantity)),
    remove: productId => setCart(previous => removeBook(previous, productId)),
    decrease: productId => setCart(previous => decreaseBook(previous, productId)),
    clear: () => setCart([]),
    totals: cartTotals(cart, books),
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const value = useContext(CartContext);
  if (!value) throw new Error('CartProvider отсутствует');
  return value;
}
