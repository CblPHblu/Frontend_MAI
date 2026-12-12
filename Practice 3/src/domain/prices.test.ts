import { describe, expect, it } from 'vitest';
import { getDiscount } from './prices';
describe('Скидка', () => {
  it('вычисляет процент', () => expect(getDiscount(1000, 800)).toBe(20));
  it('без старой цены скидки нет', () => expect(getDiscount(null, 800)).toBe(0));
  it('округляет процент', () => expect(getDiscount(900, 600)).toBe(33));
});
