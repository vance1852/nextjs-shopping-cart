import { Yuan, Fen } from "../types";

export function yuanToFen(yuan: Yuan): Fen {
  return Math.round(yuan * 100);
}

export function fenToYuan(fen: Fen): Yuan {
  return fen / 100;
}

export function calculateLineTotal(price: Yuan, quantity: number): Fen {
  const priceInFen = yuanToFen(price);
  return priceInFen * quantity;
}

export function calculateCartTotal(
  items: { price: Yuan; quantity: number }[],
): Fen {
  return items.reduce((sum, item) => {
    const lineTotal = calculateLineTotal(item.price, item.quantity);
    return sum + lineTotal;
  }, 0);
}

export function formatPrice(fen: Fen): string {
  const yuan = fenToYuan(fen);
  return `¥${yuan.toFixed(2)}`;
}
