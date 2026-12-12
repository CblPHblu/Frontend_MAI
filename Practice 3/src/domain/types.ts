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
