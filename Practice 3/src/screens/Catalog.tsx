import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { books, genres } from '../storage/catalog';
import { formatPrice } from '../domain/prices';
import { filterBooks, readFilters } from '../domain/filters';
import type { Book } from '../domain/types';
import { useCart } from '../scenarios/CartContext';
import { usePageTitle } from './usePageTitle';

export function BookCover({ book }: { book: Book }) {
  return <div className="cover" style={{ backgroundColor: book.cover }}><span>{book.author}</span><strong>{book.title}</strong></div>;
}
function BookCard({ book }: { book: Book }) {
  const { add, cart, decrease } = useCart();
  const location = useLocation();
  const quantity = cart.find(line => line.productId === book.id)?.quantity ?? 0;
  const state = { catalogSearch: location.search };
  return <article className="book">
    <Link to={`/product/${book.id}`} state={state} className="cover-link"><BookCover book={book} /></Link>
    <div className="book-body"><small>{book.genres.join(' · ')}</small><h2><Link to={`/product/${book.id}`} state={state}>{book.title}</Link></h2><p>{book.author}</p>
      <div className="book-bottom"><p>★ {book.rating.toFixed(1)}</p>
      <div className="price"><strong>{formatPrice(book.price)}</strong>{book.oldPrice !== null && <del>{formatPrice(book.oldPrice)}</del>}</div>
      <p className={book.inStock ? 'available' : 'unavailable'}>{book.inStock ? 'В наличии' : 'Нет в наличии'}</p>
      {quantity > 0 ? <div className="quantity-controls"><button className="secondary" aria-label={`Уменьшить количество: ${book.title}`} onClick={() => decrease(book.id)}>{quantity === 1 ? '🗑' : '−'}</button><span aria-live="polite">{quantity} шт.</span><button aria-label={`Добавить: ${book.title}`} disabled={!book.inStock || quantity >= 10} onClick={() => add(book, 1)}>+</button></div> : book.inStock && <button className="add-button" onClick={() => add(book, 1)}>В корзину</button>}
      </div>
    </div>
  </article>;
}
export function Catalog() {
  usePageTitle('Каталог');
  const [params, setParams] = useSearchParams();
  const filters = readFilters(params);
  const visible = filterBooks(books, filters);
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  }
  function toggleGenre(genre: string) {
    const next = new URLSearchParams(params);
    next.delete('genre');
    const selected = filters.genres.includes(genre) ? filters.genres.filter(item => item !== genre) : [...filters.genres, genre];
    selected.forEach(item => next.append('genre', item));
    setParams(next);
  }
  return <><h1>Каталог книг</h1><p className="muted">Найди свою следующую историю.</p>
    <section className="filters" aria-label="Фильтры каталога">
      <div className="filter-row">
        <label>Поиск<input type="search" value={filters.search} onChange={event => update('q', event.target.value)} placeholder="Название или автор" /></label>
        <label>Сортировка<select value={filters.sort} onChange={event => update('sort', event.target.value)}>
          <option value="title">По названию</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="rating">По рейтингу</option><option value="year">По году (новые сначала)</option>
        </select></label>
      </div>
      <fieldset><legend>Жанры</legend><div className="choices">{genres.map(genre => <label key={genre}><input type="checkbox" checked={filters.genres.includes(genre)} onChange={() => toggleGenre(genre)} />{genre}</label>)}</div></fieldset>
      <div className="filter-row"><label>Цена от, ₽<input type="number" min="0" value={params.get('min') ?? ''} onChange={event => update('min', event.target.value)} /></label>
      <label>Цена до, ₽<input type="number" min="0" value={params.get('max') ?? ''} onChange={event => update('max', event.target.value)} /></label></div>
      <div className="choices"><label><input type="checkbox" checked={filters.inStock} onChange={event => update('stock', event.target.checked ? '1' : '')} />Только в наличии</label><button type="button" className="secondary" onClick={() => setParams({})}>Сбросить фильтры</button></div>
    </section>
    <p className="muted" aria-live="polite">Найдено книг: {visible.length} из {books.length}</p>
    {visible.length ? <div className="catalog">{visible.map(book => <BookCard key={book.id} book={book} />)}</div> : <section className="empty"><h2>Ничего не найдено</h2><p>Попробуйте изменить параметры поиска.</p><button onClick={() => setParams({})}>Сбросить фильтры</button></section>}
  </>;
}
