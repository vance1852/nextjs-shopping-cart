import { NextRequest, NextResponse } from 'next/server';

// BUG: Server-side order validation also uses raw float arithmetic
// This means the backend doesn't catch the precision error either

interface OrderItem {
  productId: number;
  price: number;
  quantity: number;
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const items: OrderItem[] = body.items;

  if (!items || items.length === 0) {
    return NextResponse.json({ error: 'No items in order' }, { status: 400 });
  }

  // BUG: float arithmetic for total validation
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = {
    id: Date.now().toString(),
    items,
    totalAmount, // This will have precision errors
    createdAt: new Date().toISOString(),
  };

  // In a real app, this would save to a database
  return NextResponse.json(order, { status: 201 });
}