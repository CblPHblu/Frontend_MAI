import { expect, test } from 'vitest';
import { emptyForm, validateCustomer, makeCustomer, normalizePhone, createOrder } from './orders';
import type { Book, Customer } from './types';
const form = { ...emptyForm, name: 'Иван', email: 'ivan@example.com', phone: '8 (999) 123-45-67' };
const customer: Customer = { name: 'Иван', email: 'ivan@example.com', phone: '+79991234567', method: 'pickup', comment: '' };
const book: Book = { id: 'a', title: 'Книга', author: 'Автор', description: 'Описание', price: 800, oldPrice: 1000, genres: ['Классика'], rating: 4, inStock: true, pages: 100, year: 2020, cover: '#123456' };
const cart = [{ productId: 'a', quantity: 2 }];
const date = '2026-12-12T12:00:00.000Z';
test('пустая форма не проходит', () => expect(Object.keys(validateCustomer(emptyForm))).toEqual(['name', 'email', 'phone']));
test('нормализует телефон', () => expect(normalizePhone(form.phone)).toBe('+79991234567'));
test('отклоняет короткий телефон', () => expect(normalizePhone('123')).toBeNull());
test('доставка требует город и адрес', () => expect(Object.keys(validateCustomer({ ...form, method: 'delivery' }))).toEqual(['city', 'address']));
test('самовывоз не хранит адрес', () => expect(makeCustomer({ ...form, city: 'Москва', address: 'Улица' })).toEqual(customer));
test('доставка сохраняет адрес', () => expect(makeCustomer({ ...form, method: 'delivery', city: 'Москва', address: 'Улица' })).toEqual({ ...customer, method: 'delivery', city: 'Москва', address: 'Улица' }));
test('проверяет длину имени и комментария', () => expect(Object.keys(validateCustomer({ ...form, name: 'а'.repeat(61), comment: 'а'.repeat(301) }))).toEqual(['name', 'comment']));
test('создаёт снимок цены и покупателя', () => { const order = createOrder(cart, [book], customer, [], date); expect(order?.total).toBe(1600); expect(order?.lines[0].unitPrice).toBe(800); expect(order?.customer).toEqual(customer); expect(order?.customer).not.toBe(customer); expect(order?.date).toBe(date); });
test('не создаёт пустой заказ', () => expect(createOrder([], [book], customer, [], date)).toBeNull());
test('не создаёт заказ с отсутствующим товаром', () => expect(createOrder(cart, [{ ...book, inStock: false }], customer, [], date)).toBeNull());
test('повторный заказ получает новый номер', () => { const first = createOrder(cart, [book], customer, [], date); if (!first) throw new Error('Заказ не создан'); expect(createOrder(cart, [book], customer, [first], date)?.id).not.toBe(first.id); });

test('имя не может состоять только из цифр', () => expect(validateCustomer({ ...form, name: '12345' }).name).toBeDefined());
test('город должен содержать буквы, адрес может содержать цифры', () => {
  expect(validateCustomer({ ...form, method: 'delivery', city: '123', address: '12' }).city).toBeDefined();
  expect(validateCustomer({ ...form, method: 'delivery', city: 'Москва', address: '12' })).toEqual({});
});
test('изменение каталога не меняет снимок заказа', () => {
  const order = createOrder(cart, [book], customer, [], date);
  const changedBook = { ...book, price: 1200 };
  expect(createOrder(cart, [changedBook], customer, [], date)?.total).toBe(2400);
  expect(order?.total).toBe(1600);
  expect(order?.lines[0].unitPrice).toBe(800);
});
