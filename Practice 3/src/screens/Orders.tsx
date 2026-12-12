import { Link, useParams } from 'react-router-dom';
import { useOrders } from '../scenarios/OrderContext';
import { formatPrice } from '../domain/prices';
import { usePageTitle } from './usePageTitle';

function formatDate(date: string) { return new Date(date).toLocaleString('ru-RU'); }
export function Orders() {
  usePageTitle('История заказов');
  const { orders } = useOrders();
  return <><h1>История заказов</h1>{orders.length === 0 ? <section className="empty"><h2>Заказов пока нет</h2><Link to="/">Перейти в каталог</Link></section> : <section aria-label="Прошлые заказы">{orders.map(order => <article className="order-card" key={order.id}><h2><Link to={`/order/${order.id}`}>Заказ №{order.id}</Link></h2><p>{formatDate(order.date)}</p><p>Позиций: {order.lines.length} · Книг: {order.lines.reduce((sum, line) => sum + line.quantity, 0)}</p><strong>{formatPrice(order.total)}</strong></article>)}</section>}</>;
}
export function OrderPage() {
  const { id } = useParams();
  const { orders } = useOrders();
  const order = orders.find(item => item.id === id);
  usePageTitle(order ? `Заказ №${order.id}` : 'Заказ не найден');
  if (!order) return <section className="empty"><h1>Заказ не найден</h1><Link to="/orders">К истории заказов</Link></section>;
  const customer = order.customer;
  return <><h1>Заказ №{order.id}</h1><p className="muted">{formatDate(order.date)}</p><div className="cart-layout"><section aria-label="Состав заказа">{order.lines.map(line => <article className="order-card" key={line.productId}><h2>{line.title}</h2><p>{line.author}</p><p>{formatPrice(line.unitPrice)} × {line.quantity} шт.</p><strong>{formatPrice(line.unitPrice * line.quantity)}</strong></article>)}</section><section className="summary"><h2>Покупатель</h2><p>{customer.name}</p><p>{customer.email}</p><p>{customer.phone}</p><p>Получение: {customer.method === 'pickup' ? 'самовывоз' : 'доставка'}</p>{customer.method === 'delivery' && <p>{customer.city}, {customer.address}</p>}{customer.comment && <p>Комментарий: {customer.comment}</p>}<h2>Итого: {formatPrice(order.total)}</h2><p><Link to="/orders">История заказов</Link></p><Link to="/">Продолжить покупки</Link></section></div></>;
}
