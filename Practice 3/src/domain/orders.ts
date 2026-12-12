import type { Book, CartLine, Customer, Order } from './types';
import { cartDetails, cartTotals } from './cart';

export interface CustomerForm {
  name: string;
  email: string;
  phone: string;
  method: 'pickup' | 'delivery';
  city: string;
  address: string;
  comment: string;
}
export type FormErrors = Partial<Record<keyof CustomerForm, string>>;
export const emptyForm: CustomerForm = { name: '', email: '', phone: '', method: 'pickup', city: '', address: '', comment: '' };

export function normalizePhone(phone: string): string | null {
  const compact = phone.trim().replace(/[\s()-]/g, '');
  if (!/^(?:\+7|7|8)\d{10}$/.test(compact)) return null;
  return '+7' + compact.slice(-10);
}
export function validateCustomer(form: CustomerForm): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2 || form.name.trim().length > 60) errors.name = 'Введите имя от 2 до 60 символов.';
  if (!errors.name && !/\p{L}/u.test(form.name)) errors.name = 'Имя должно содержать буквы.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Введите корректный email.';
  if (!normalizePhone(form.phone)) errors.phone = 'Введите российский номер телефона.';
  if (form.method === 'delivery') {
    if (!/\p{L}/u.test(form.city)) errors.city = 'Укажите название города.';
    if (!form.address.trim()) errors.address = 'Укажите адрес.';
  }
  if (form.comment.length > 300) errors.comment = 'Не более 300 символов.';
  return errors;
}
export function makeCustomer(form: CustomerForm): Customer | null {
  const phone = normalizePhone(form.phone);
  if (!phone || Object.keys(validateCustomer(form)).length) return null;
  const base = { name: form.name.trim(), email: form.email.trim(), phone, comment: form.comment.trim() };
  return form.method === 'delivery' ? { ...base, method: 'delivery', city: form.city.trim(), address: form.address.trim() } : { ...base, method: 'pickup' };
}
export function createOrder(cart: CartLine[], books: readonly Book[], customer: Customer, previous: Order[], date: string): Order | null {
  const totals = cartTotals(cart, books);
  if (!cart.length || totals.blocked) return null;
  const lines = cartDetails(cart, books).flatMap(({ book, quantity }) => book ? [{ productId: book.id, title: book.title, author: book.author, unitPrice: book.price, quantity }] : []);
  let number = previous.length + 1;
  while (previous.some(order => order.id === String(number))) number++;
  return { id: String(number), date, customer: { ...customer }, lines, total: totals.payable };
}
