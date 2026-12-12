import { describe, expect, test } from 'vitest';
import { addBook, changeQuantity, removeBook, decreaseBook, cartTotals } from './cart';
import type { Book } from './types';
const book: Book = { id: 'a', title: 'Книга', author: 'Автор', description: 'Описание', price: 800, oldPrice: 1000, genres: ['Классика'], rating: 4, inStock: true, pages: 100, year: 2020, cover: '#123456' };
const cart = [{ productId: 'a', quantity: 2 }];
describe('Корзина', () => {
  test('добавляет книгу', () => expect(addBook([], book, 2)).toEqual(cart));
  test('не добавляет отсутствующую книгу', () => expect(addBook([], { ...book, inStock: false }, 1)).toEqual([]));
  test('ограничивает количество десятью', () => expect(addBook(cart, book, 10)[0].quantity).toBe(10));
  test('изменяет количество', () => expect(changeQuantity(cart, book, 'a', 5)[0].quantity).toBe(5));
  test('запрещает недопустимое количество', () => expect(changeQuantity(cart, book, 'a', 0)).toEqual(cart));
  test('не увеличивает количество отсутствующего товара', () => expect(changeQuantity(cart, { ...book, inStock: false }, 'a', 3)).toEqual(cart));
  test('удаляет позицию', () => expect(removeBook(cart, 'a')).toEqual([]));
  test('считает итог по актуальным ценам', () => expect(cartTotals(cart, [book])).toEqual({ count: 2, subtotal: 2000, discount: 400, payable: 1600, blocked: false }));
  test('блокирует заказ с отсутствующим товаром', () => expect(cartTotals(cart, [{ ...book, inStock: false }]).blocked).toBe(true));
});
test('уменьшает количество на одну единицу', () => expect(decreaseBook(cart, 'a')).toEqual([{ productId: 'a', quantity: 1 }]));
test('удаляет последний экземпляр', () => expect(decreaseBook([{ productId: 'a', quantity: 1 }], 'a')).toEqual([]));
