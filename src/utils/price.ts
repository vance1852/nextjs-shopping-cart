// BUG: All price calculations use raw floating-point arithmetic.
// This causes precision errors like 0.1 + 0.2 = 0.30000000000000004

export function calculateLineTotal(price: number, quantity: number): number {
  return price * quantity; // BUG: float multiplication
}

export function calculateCartTotal(items: { price: number; quantity: number }[]): number {
  // BUG: accumulating float additions
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function formatPrice(price: number): string {
  return `¥${price}`; // BUG: no rounding, shows raw float like ¥0.30000000000000004
}