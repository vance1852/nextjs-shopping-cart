import {
  yuanToFen,
  fenToYuan,
  calculateLineTotal,
  calculateCartTotal,
  formatPrice,
} from "../price";

describe("价格计算工具函数测试", () => {
  describe("yuanToFen", () => {
    it("应该将元正确转换为分", () => {
      expect(yuanToFen(0.1)).toBe(10);
      expect(yuanToFen(0.2)).toBe(20);
      expect(yuanToFen(0.3)).toBe(30);
      expect(yuanToFen(1)).toBe(100);
      expect(yuanToFen(9.99)).toBe(999);
      expect(yuanToFen(0.01)).toBe(1);
    });

    it("应该处理浮点数精度问题", () => {
      expect(yuanToFen(0.1 + 0.2)).toBe(30);
      expect(yuanToFen(0.7)).toBe(70);
    });
  });

  describe("fenToYuan", () => {
    it("应该将分正确转换为元", () => {
      expect(fenToYuan(10)).toBe(0.1);
      expect(fenToYuan(20)).toBe(0.2);
      expect(fenToYuan(30)).toBe(0.3);
      expect(fenToYuan(100)).toBe(1);
      expect(fenToYuan(999)).toBe(9.99);
      expect(fenToYuan(1)).toBe(0.01);
    });
  });

  describe("calculateLineTotal", () => {
    it("应该正确计算单行商品总价", () => {
      expect(calculateLineTotal(0.1, 1)).toBe(10);
      expect(calculateLineTotal(0.2, 3)).toBe(60);
      expect(calculateLineTotal(9.99, 2)).toBe(1998);
      expect(calculateLineTotal(0.01, 100)).toBe(100);
    });

    it("应该避免浮点数精度问题", () => {
      expect(calculateLineTotal(0.1, 3)).toBe(30);
      expect(calculateLineTotal(0.7, 1)).toBe(70);
    });
  });

  describe("calculateCartTotal", () => {
    it("应该正确计算购物车总价", () => {
      const items = [
        { price: 0.1, quantity: 1 },
        { price: 0.2, quantity: 1 },
        { price: 0.3, quantity: 1 },
      ];
      expect(calculateCartTotal(items)).toBe(60);
    });

    it("应该处理空购物车", () => {
      expect(calculateCartTotal([])).toBe(0);
    });

    it("应该避免多个浮点数累加的精度问题", () => {
      const items = [
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
        { price: 0.1, quantity: 1 },
      ];
      expect(calculateCartTotal(items)).toBe(100);
    });

    it("应该处理复杂的购物车组合", () => {
      const items = [
        { price: 19.99, quantity: 2 },
        { price: 29.99, quantity: 1 },
        { price: 9.99, quantity: 3 },
      ];
      expect(calculateCartTotal(items)).toBe(3998 + 2999 + 2997);
    });
  });

  describe("formatPrice", () => {
    it("应该正确格式化价格显示", () => {
      expect(formatPrice(10)).toBe("¥0.10");
      expect(formatPrice(20)).toBe("¥0.20");
      expect(formatPrice(30)).toBe("¥0.30");
      expect(formatPrice(100)).toBe("¥1.00");
      expect(formatPrice(999)).toBe("¥9.99");
      expect(formatPrice(1)).toBe("¥0.01");
      expect(formatPrice(12345)).toBe("¥123.45");
    });

    it("应该显示两位小数", () => {
      expect(formatPrice(5)).toBe("¥0.05");
      expect(formatPrice(150)).toBe("¥1.50");
      expect(formatPrice(200)).toBe("¥2.00");
    });
  });
});
