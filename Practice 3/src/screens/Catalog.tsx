import { books } from '../storage/catalog';
import { formatPrice } from '../domain/prices';
import type { Book } from '../domain/types';
function BookCard({ book }: { book: Book }) {
  return <article className="book">
    <div className="cover" style={{ backgroundColor: book.cover }}><span>{book.author}</span><strong>{book.title}</strong></div>
    <div className="book-body"><small>{book.genres.join(' · ')}</small><h2>{book.title}</h2><p>{book.author}</p><p>★ {book.rating.toFixed(1)}</p>
      <div className="price"><strong>{formatPrice(book.price)}</strong>{book.oldPrice !== null && <del>{formatPrice(book.oldPrice)}</del>}</div>
      <p className={book.inStock ? 'available' : 'unavailable'}>{book.inStock ? 'В наличии' : 'Нет в наличии'}</p>
    </div>
  </article>;
}
export function Catalog() {
  return <><h1>Каталог книг</h1><p className="muted">Найди свою следующую историю. Книг в каталоге: {books.length}</p><div className="catalog">{books.map(book => <BookCard key={book.id} book={book} />)}</div></>;
}
