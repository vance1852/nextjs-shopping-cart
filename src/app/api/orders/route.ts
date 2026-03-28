import { NextRequest, NextResponse } from 'next/server';

interface OrderItem {
  productId: number;
  price: number;
  quantity: number;
}

function yuanToFen(yuan: number): number {
  return Math.round(yuan * 100);
}

function fenToYuan(fen: number): number {
  return fen / 100;
}

function calculateLineTotal(price: number, quantity: number): number {
  const priceInFen = yuanToFen(price);
  return priceInFen * quantity;
}

function calculateOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => {
    const lineTotal = calculateLineTotal(item.price, item.quantity);
    return sum + lineTotal;
  }, 0);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const items: OrderItem[] = body.items;

  if (!items || items.length === 0) {
    return NextResponse.json({ error: 'No items in order' }, { status: 400 });
  }

  const totalAmountInFen = calculateOrderTotal(items);
  const totalAmount = fenToYuan(totalAmountInFen);

  const order = {
    id: Date.now().toString(),
    items,
    totalAmount,
    totalAmountInFen,
    createdAt: new Date().toISOString(),
  };

  return NextResponse.json(order, { status: 201 });
}
