export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  oldPrice: number | null;
  genres: string[];
  rating: number;
  inStock: boolean;
  pages: number;
  year: number;
  cover: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export type Customer = { name: string; email: string; phone: string; comment: string } & (
  { method: 'pickup' } | { method: 'delivery'; city: string; address: string }
);
export interface OrderLine {
  productId: string;
  title: string;
  author: string;
  unitPrice: number;
  quantity: number;
}
export interface Order {
  id: string;
  date: string;
  customer: Customer;
  lines: OrderLine[];
  total: number;
}
