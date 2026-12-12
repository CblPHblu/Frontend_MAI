import { Link } from 'react-router-dom';
import { Catalog } from './screens/Catalog';
export function App() {
  return <><header><div className="container header"><Link className="brand" to="/">Филькина грамота</Link><span>Книжный магазин</span></div></header><main className="container"><Catalog /></main></>;
}
