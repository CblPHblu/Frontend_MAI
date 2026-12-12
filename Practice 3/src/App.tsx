import { OrderProvider } from './scenarios/OrderContext';
import { Checkout } from './screens/Checkout';
import { Orders, OrderPage } from './screens/Orders';
import { Link, Route, Routes } from 'react-router-dom';
import { CartProvider, useCart } from './scenarios/CartContext';
import { Cart } from './screens/Cart';
import { Catalog } from './screens/Catalog';
import { Product } from './screens/Product';
import { usePageTitle } from './screens/usePageTitle';
function NotFound() {
  usePageTitle('Страница не найдена');
  return <section className="empty"><h1>404 — Страница не найдена</h1><Link to="/">Вернуться в каталог</Link></section>;
}
function Shop() {
  const { totals } = useCart();
  return <><header><div className="container header"><Link className="brand" to="/">Филькина грамота</Link><nav><Link to="/cart">Корзина ({totals.count})</Link><Link to="/orders">История заказов</Link></nav></div></header><main className="container"><Routes><Route path="/" element={<Catalog />} /><Route path="/product/:id" element={<Product />} /><Route path="/cart" element={<Cart />} /><Route path="/checkout" element={<Checkout />} /><Route path="/orders" element={<Orders />} /><Route path="/order/:id" element={<OrderPage />} /><Route path="*" element={<NotFound />} /></Routes></main></>;
}

export function App() {
  return <CartProvider><OrderProvider><Shop /></OrderProvider></CartProvider>;
}
