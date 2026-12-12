import { Link } from 'react-router-dom';
import { useCart } from '../scenarios/CartContext';
import { cartDetails } from '../domain/cart';
import { formatPrice } from '../domain/prices';
import { books } from '../storage/catalog';
import { usePageTitle } from './usePageTitle';

export function Cart() {
  usePageTitle('Корзина');
  const { cart, change, remove, decrease, totals } = useCart();
  if (!cart.length) return <><h1>Корзина</h1><section className="empty"><h2>Корзина пуста</h2><Link to="/">Перейти в каталог</Link></section></>;
  return <><h1>Корзина</h1><div className="cart-layout"><section aria-label="Товары в корзине">
    {cartDetails(cart, books).map(line => <article className="cart-line" key={line.productId}>
      <div><h2>{line.book ? <Link to={`/product/${line.productId}`}>{line.book.title}</Link> : 'Товар больше не доступен'}</h2><p>{line.book?.author}</p><p>{line.book ? `${formatPrice(line.book.price)} за шт.` : 'Цена недоступна'}</p>
      {!line.book?.inStock && <p className="unavailable">Нет в наличии. Удалите товар для оформления.</p>}</div>
      <div><div className="quantity-controls"><button className="secondary" aria-label={`Уменьшить количество: ${line.book?.title ?? line.productId}`} onClick={() => decrease(line.productId)}>−</button><button aria-label={`Увеличить количество: ${line.book?.title ?? line.productId}`} disabled={!line.book?.inStock || line.quantity >= 10} onClick={() => change(line.productId, line.quantity + 1)}>+</button></div><label>Количество<select value={line.quantity} onChange={event => change(line.productId, Number(event.target.value))}>
        {Array.from({ length: line.book?.inStock ? 10 : line.quantity }, (_, index) => index + 1).map(quantity => <option key={quantity} value={quantity}>{quantity}</option>)}
      </select></label></div>
      <div><strong>{line.book ? formatPrice(line.book.price * line.quantity) : '—'}</strong><p><button className="secondary" onClick={() => remove(line.productId)} aria-label={`Удалить ${line.book?.title ?? line.productId}`}>Удалить</button></p></div>
    </article>)}
  </section><section className="summary" aria-label="Итог корзины"><h2>Итого</h2><p>Количество: {totals.count} шт.</p><p>Без скидки: {formatPrice(totals.subtotal)}</p><p>Скидка: {formatPrice(totals.discount)}</p><p><strong>К оплате: {formatPrice(totals.payable)}</strong></p>{totals.blocked && <p className="unavailable">Удалите недоступные книги.</p>}{totals.blocked ? <button disabled>Оформить заказ</button> : <Link className="button-link" to="/checkout">Оформить заказ</Link>}<p><Link to="/">Продолжить покупки</Link></p></section></div></>;
}
