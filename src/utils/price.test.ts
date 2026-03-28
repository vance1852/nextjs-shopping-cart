import { 
  toCents, 
  toYuan, 
  calculateLineTotal, 
  calculateCartTotal, 
  formatPrice 
} from './price';

describe('Price Utils', () => {
  describe('toCents', () => {
    it('should convert yuan to cents correctly', () => {
      expect(toCents(0.1)).toBe(10);
      expect(toCents(0.2)).toBe(20);
      expect(toCents(0.3)).toBe(30);
      expect(toCents(19.99)).toBe(1999);
      expect(toCents(9.9)).toBe(990);
      expect(toCents(3.33)).toBe(333);
    });

    it('should handle edge cases correctly', () => {
      expect(toCents(0)).toBe(0);
      expect(toCents(100)).toBe(10000);
    });
  });

  describe('toYuan', () => {
    it('should convert cents to yuan correctly', () => {
      expect(toYuan(10)).toBe(0.1);
      expect(toYuan(20)).toBe(0.2);
      expect(toYuan(30)).toBe(0.3);
      expect(toYuan(1999)).toBe(19.99);
    });
  });

  describe('calculateLineTotal', () => {
    it('should calculate line total without floating point errors', () => {
      // Test case that used to fail: 0.1 * 3 = 0.30000000000000004
      expect(calculateLineTotal(0.1, 3)).toBe(0.3);
      expect(calculateLineTotal(0.2, 2)).toBe(0.4);
      expect(calculateLineTotal(0.3, 5)).toBe(1.5);
      expect(calculateLineTotal(19.99, 2)).toBe(39.98);
    });
  });

  describe('calculateCartTotal', () => {
    it('should calculate cart total without floating point errors', () => {
      // Test case that used to fail: 0.1 + 0.2 + 0.3 = 0.60000000000000004
      const items = [
        { price: 0.1, quantity: 1 },
        { price: 0.2, quantity: 1 },
        { price: 0.3, quantity: 1 }
      ];
      expect(calculateCartTotal(items)).toBe(0.6);
    });

    it('should handle multiple quantities correctly', () => {
      const items = [
        { price: 0.1, quantity: 3 },
        { price: 0.2, quantity: 2 },
        { price: 0.3, quantity: 1 }
      ];
      // 0.3 + 0.4 + 0.3 = 1.0
      expect(calculateCartTotal(items)).toBe(1.0);
    });
  });

  describe('formatPrice', () => {
    it('should format price with exactly two decimal places', () => {
      expect(formatPrice(0.1)).toBe('¥0.10');
      expect(formatPrice(0.2)).toBe('¥0.20');
      expect(formatPrice(0.6)).toBe('¥0.60');
      expect(formatPrice(19.99)).toBe('¥19.99');
      expect(formatPrice(9.9)).toBe('¥9.90');
      expect(formatPrice(3.33)).toBe('¥3.33');
    });

    it('should handle numbers with floating point precision errors', () => {
      // Even if we get 0.30000000000000004, it should format correctly
      expect(formatPrice(0.30000000000000004)).toBe('¥0.30');
      expect(formatPrice(0.6000000000000001)).toBe('¥0.60');
    });
  });
});
