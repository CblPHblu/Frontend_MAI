import data from '../data/books.json';
import type { Book } from '../domain/types';
export const genres = ['Классика', 'Фантастика', 'Детектив', 'Приключения', 'Научпоп', 'Психология'];
export const books: readonly Book[] = data;
