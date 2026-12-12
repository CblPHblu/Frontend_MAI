import { Link, Route, Routes } from 'react-router-dom';
import { Catalog } from './screens/Catalog';
import { Product } from './screens/Product';
import { usePageTitle } from './screens/usePageTitle';
function NotFound() {
  usePageTitle('Страница не найдена');
  return <section className="empty"><h1>404 — Страница не найдена</h1><Link to="/">Вернуться в каталог</Link></section>;
}
export function App() {
  return <><header><div className="container header"><Link className="brand" to="/">Филькина грамота</Link><span>Книжный магазин</span></div></header><main className="container"><Routes><Route path="/" element={<Catalog />} /><Route path="/product/:id" element={<Product />} /><Route path="*" element={<NotFound />} /></Routes></main></>;
}
