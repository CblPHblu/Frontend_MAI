import { Link, useParams, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../scenarios/CartContext';
import { books } from '../storage/catalog';
import { formatPrice, getDiscount } from '../domain/prices';
import { BookCover } from './Catalog';
import { usePageTitle } from './usePageTitle';
export function Product() {
  const { id } = useParams();
  const location = useLocation();
  const state: unknown = location.state;
  const catalogSearch = typeof state === 'object' && state !== null && 'catalogSearch' in state && typeof state.catalogSearch === 'string' && state.catalogSearch.startsWith('?') ? state.catalogSearch : '';
  const [quantity, setQuantity] = useState(1);
  const { cart, add } = useCart();
  const book = books.find(item => item.id === id);
  usePageTitle(book?.title ?? 'Товар не найден');
  if (!book) return <section className="empty"><h1>Товар не найден</h1><Link to="/">Вернуться в каталог</Link></section>;
  const inCart = cart.find(line => line.productId === book.id)?.quantity ?? 0;
  const discount = getDiscount(book.oldPrice, book.price);
  return <><p><Link to={`/${catalogSearch}`}>← Вернуться в каталог</Link></p><div className="product"><BookCover book={book}/><section><h1>{book.title}</h1><p>{book.author}</p><p>{book.description}</p><dl><dt>Жанры</dt><dd>{book.genres.join(', ')}</dd><dt>Рейтинг</dt><dd>★ {book.rating.toFixed(1)}</dd><dt>Страниц</dt><dd>{book.pages}</dd><dt>Год издания</dt><dd>{book.year}</dd></dl><div className="price"><strong>{formatPrice(book.price)}</strong>{book.oldPrice !== null && <del>{formatPrice(book.oldPrice)}</del>}{discount > 0 && <span>−{discount}%</span>}</div><p className={book.inStock ? 'available' : 'unavailable'}>{book.inStock ? 'В наличии' : 'Нет в наличии — добавление невозможно'}</p>{book.inStock && <div className="product-actions"><label>Количество<select value={quantity} onChange={event => setQuantity(Number(event.target.value))}>{Array.from({ length: 10 }, (_, index) => index + 1).map(count => <option key={count} value={count}>{count}</option>)}</select></label><button disabled={inCart + quantity > 10} onClick={() => add(book, quantity)}>Добавить в корзину</button><p aria-live="polite">В корзине: {inCart} шт. {inCart + quantity > 10 && 'Максимум 10 шт. на книгу.'}</p><Link to="/cart">Перейти в корзину</Link></div>}</section></div></>;
}
