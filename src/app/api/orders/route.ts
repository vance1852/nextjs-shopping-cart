import { NextRequest, NextResponse } from 'next/server';

interface OrderItem {
  productId: number;
  price: number;
  quantity: number;
}

// Convert price from yuan (float) to cents (integer) to avoid floating point precision errors
function toCents(price: number): number {
  return Math.round(price * 100);
}

// Convert cents (integer) back to yuan (float)
function toYuan(cents: number): number {
  return cents / 100;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const items: OrderItem[] = body.items;

  if (!items || items.length === 0) {
    return NextResponse.json({ error: 'No items in order' }, { status: 400 });
  }

  // Use integer cents calculation to avoid precision errors
  const totalAmountInCents = items.reduce((sum, item) => {
    const itemTotalInCents = toCents(item.price) * item.quantity;
    return sum + itemTotalInCents;
  }, 0);
  
  const totalAmount = toYuan(totalAmountInCents);

  const order = {
    id: Date.now().toString(),
    items,
    totalAmount,
    createdAt: new Date().toISOString(),
  };

  // In a real app, this would save to a database
  return NextResponse.json(order, { status: 201 });
}