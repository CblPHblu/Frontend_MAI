import { Link, useParams } from 'react-router-dom';
import { books } from '../storage/catalog';
import { formatPrice, getDiscount } from '../domain/prices';
import { BookCover } from './Catalog';
import { usePageTitle } from './usePageTitle';
export function Product() {
  const { id } = useParams();
  const book = books.find(item => item.id === id);
  usePageTitle(book?.title ?? 'Товар не найден');
  if (!book) return <section className="empty"><h1>Товар не найден</h1><Link to="/">Вернуться в каталог</Link></section>;
  const discount = getDiscount(book.oldPrice, book.price);
  return <><p><Link to="/">← Каталог</Link></p><div className="product"><BookCover book={book}/><section><h1>{book.title}</h1><p>{book.author}</p><p>{book.description}</p><dl><dt>Жанры</dt><dd>{book.genres.join(', ')}</dd><dt>Рейтинг</dt><dd>★ {book.rating.toFixed(1)}</dd><dt>Страниц</dt><dd>{book.pages}</dd><dt>Год издания</dt><dd>{book.year}</dd></dl><div className="price"><strong>{formatPrice(book.price)}</strong>{book.oldPrice !== null && <del>{formatPrice(book.oldPrice)}</del>}{discount > 0 && <span>−{discount}%</span>}</div><p className={book.inStock ? 'available' : 'unavailable'}>{book.inStock ? 'В наличии' : 'Нет в наличии — добавление невозможно'}</p></section></div></>;
}
