import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { emptyForm, makeCustomer, validateCustomer } from '../domain/orders';
import type { CustomerForm } from '../domain/orders';
import { formatPrice } from '../domain/prices';
import { useCart } from '../scenarios/CartContext';
import { useOrders } from '../scenarios/OrderContext';
import { usePageTitle } from './usePageTitle';

type TextField = 'name' | 'email' | 'phone' | 'city' | 'address';
export function Checkout() {
  usePageTitle('Оформление заказа');
  const { totals, cart } = useCart();
  const { submit } = useOrders();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [attempted, setAttempted] = useState(false);
  const [saveError, setSaveError] = useState('');
  const errors = attempted ? validateCustomer(form) : {};
  const blocked = !cart.length || totals.blocked;
  function update<K extends keyof CustomerForm>(key: K, value: CustomerForm[K]) {
    setForm(previous => ({ ...previous, [key]: value }));
  }
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    setSaveError('');
    const customer = makeCustomer(form);
    if (!customer || blocked) return;
    try {
      const order = submit(customer);
      if (order) navigate(`/order/${order.id}`, { replace: true });
    } catch { setSaveError('Не удалось сохранить заказ в браузере. Попробуйте ещё раз.'); }
  }
  function field(key: TextField, title: string, type = 'text') {
    return <div className="form-field"><label htmlFor={key}>{title}</label><input id={key} type={type} value={form[key]} onChange={event => update(key, event.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} required />{errors[key] && <span className="field-error" id={`${key}-error`}>{errors[key]}</span>}</div>;
  }
  return <><h1>Оформление заказа</h1><p><Link to="/cart">← Вернуться в корзину</Link></p><div className="cart-layout"><form className="checkout-form" noValidate onSubmit={onSubmit}>
    {field('name', 'Имя')}{field('email', 'Email', 'email')}{field('phone', 'Телефон', 'tel')}
    <fieldset><legend>Способ получения</legend><div className="choices"><label><input type="radio" name="method" checked={form.method === 'pickup'} onChange={() => update('method', 'pickup')} />Самовывоз</label><label><input type="radio" name="method" checked={form.method === 'delivery'} onChange={() => update('method', 'delivery')} />Доставка</label></div></fieldset>
    {form.method === 'delivery' && <>{field('city', 'Город')}{field('address', 'Адрес')}</>}
    <div className="form-field"><label htmlFor="comment">Комментарий (необязательно)</label><textarea id="comment" rows={4} value={form.comment} onChange={event => update('comment', event.target.value)} aria-invalid={Boolean(errors.comment)} aria-describedby={errors.comment ? 'comment-error' : undefined} /><small>{form.comment.length} / 300</small>{errors.comment && <span id="comment-error" className="field-error">{errors.comment}</span>}</div>
    {attempted && Object.keys(errors).length > 0 && <p role="alert" className="field-error">Исправьте ошибки в форме.</p>}{saveError && <p role="alert" className="field-error">{saveError}</p>}
    {blocked && <p className="field-error">{cart.length ? 'Удалите недоступные книги из корзины.' : 'Корзина пуста.'}</p>}
    <button disabled={blocked} type="submit">Подтвердить заказ</button>
  </form><section className="summary"><h2>Ваш заказ</h2><p>Книг: {totals.count}</p><p>Без скидки: {formatPrice(totals.subtotal)}</p><p>Скидка: {formatPrice(totals.discount)}</p><strong>К оплате: {formatPrice(totals.payable)}</strong><p className="muted">Учебный магазин. Оплата не производится.</p></section></div></>;
}
