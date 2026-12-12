import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Customer, Order } from '../domain/types';
import { createOrder } from '../domain/orders';
import { readOrders, writeOrders } from '../storage/local';
import { books } from '../storage/catalog';
import { useCart } from './CartContext';

interface OrderState {
  orders: Order[];
  submit: (customer: Customer) => Order | null;
}
const OrderContext = createContext<OrderState | null>(null);
export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState(readOrders);
  const { cart, clear } = useCart();
  function submit(customer: Customer) {
    const order = createOrder(cart, books, customer, orders, new Date().toISOString());
    if (!order) return null;
    const next = [order, ...orders];
    writeOrders(next);
    setOrders(next);
    clear();
    return order;
  }
  return <OrderContext.Provider value={{ orders, submit }}>{children}</OrderContext.Provider>;
}
export function useOrders(): OrderState {
  const value = useContext(OrderContext);
  if (!value) throw new Error('OrderProvider отсутствует');
  return value;
}
