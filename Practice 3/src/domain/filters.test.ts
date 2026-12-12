import { describe, expect, test } from 'vitest';
import { books } from '../storage/catalog';
import { filterBooks, readFilters } from './filters';
const select = (query: string) => filterBooks(books, readFilters(new URLSearchParams(query)));
describe('Фильтры каталога', () => {
  test('поиск по автору без учёта регистра', () => { const result = select('q=булгаков'); expect(result.length).toBeGreaterThan(0); expect(result.every(book => book.author.includes('Булгаков'))).toBe(true); });
  test('поиск без результатов', () => expect(select('q=zzzz')).toEqual([]));
  test('жанры, наличие и диапазон цены', () => { const result = select('genre=Классика&genre=Фантастика&stock=1&min=300&max=1500'); expect(result.length).toBeGreaterThan(0); expect(result.every(book => book.inStock && book.price >= 300 && book.price <= 1500 && book.genres.some(genre => ['Классика', 'Фантастика'].includes(genre)))).toBe(true); });
  test('сортировка по возрастанию цены', () => { const prices = select('sort=price-asc').map(book => book.price); expect(prices).toEqual([...prices].sort((a,b) => a-b)); });
  test('некорректные параметры URL безопасны', () => { expect(readFilters(new URLSearchParams('min=abc&max=-1&sort=wrong'))).toMatchObject({ min: null, max: null, sort: 'title' }); });
});
