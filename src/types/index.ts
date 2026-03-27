export interface Product {
  id: number;
  name: string;
  price: number; // BUG: stored as float (e.g. 0.1, 0.2)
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
  totalAmount: number;
  createdAt: string;
}