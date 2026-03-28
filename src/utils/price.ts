// Convert price from yuan (float) to cents (integer) to avoid floating point precision errors
export function toCents(price: number): number {
  return Math.round(price * 100);
}

// Convert cents (integer) back to yuan (float) for display purposes
export function toYuan(cents: number): number {
  return cents / 100;
}

export function calculateLineTotal(price: number, quantity: number): number {
  const priceInCents = toCents(price);
  const lineTotalInCents = priceInCents * quantity;
  return toYuan(lineTotalInCents);
}

export function calculateCartTotal(items: { price: number; quantity: number }[]): number {
  const totalInCents = items.reduce((sum, item) => {
    const itemTotalInCents = toCents(item.price) * item.quantity;
    return sum + itemTotalInCents;
  }, 0);
  return toYuan(totalInCents);
}

export function formatPrice(price: number): string {
  // Ensure price is always displayed with exactly two decimal places
  const cents = toCents(price);
  const formatted = (cents / 100).toFixed(2);
  return `¥${formatted}`;
}