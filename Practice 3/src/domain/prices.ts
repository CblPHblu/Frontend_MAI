export function formatPrice(price: number): string {
  return `${price.toLocaleString('ru-RU')} ₽`;
}
export function getDiscount(oldPrice: number | null, price: number): number {
  return oldPrice !== null && oldPrice > price ? Math.round((oldPrice - price) / oldPrice * 100) : 0;
}
