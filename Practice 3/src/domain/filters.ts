import type { Book } from './types';

export const sorts = ['title', 'price-asc', 'price-desc', 'rating', 'year'];
export interface Filters {
  search: string;
  genres: string[];
  min: number | null;
  max: number | null;
  inStock: boolean;
  sort: string;
}
function readPrice(value: string | null): number | null {
  if (value === null || value.trim() === '') return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}
export function readFilters(params: URLSearchParams): Filters {
  const sort = params.get('sort') ?? 'title';
  return { search: params.get('q') ?? '', genres: params.getAll('genre'),
    min: readPrice(params.get('min')), max: readPrice(params.get('max')),
    inStock: params.get('stock') === '1', sort: sorts.includes(sort) ? sort : 'title' };
}
export function filterBooks(books: readonly Book[], filters: Filters): Book[] {
  const query = filters.search.trim().toLocaleLowerCase('ru');
  return books.filter(book => {
    const matchesSearch = book.title.toLocaleLowerCase('ru').includes(query) || book.author.toLocaleLowerCase('ru').includes(query);
    return matchesSearch && (!filters.genres.length || filters.genres.some(genre => book.genres.includes(genre)))
      && (filters.min === null || book.price >= filters.min)
      && (filters.max === null || book.price <= filters.max)
      && (!filters.inStock || book.inStock);
  }).sort((a, b) => {
    switch (filters.sort) {
      case 'price-asc': return a.price - b.price;
      case 'price-desc': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'year': return b.year - a.year;
      default: return a.title.localeCompare(b.title, 'ru');
    }
  });
}
