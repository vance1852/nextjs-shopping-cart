export type Yuan = number;
export type Fen = number;

export interface Product {
  id: number;
  name: string;
  price: Yuan;
  image: string;
  category: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: Yuan;
  totalAmountInFen?: Fen;
  createdAt: string;
}