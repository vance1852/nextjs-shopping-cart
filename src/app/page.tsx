"use client";

import { useState } from "react";
import { Product, CartItem } from "../types";
import { products as allProducts } from "../data/products";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";

export default function HomePage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
    } else {
      setCartItems((prev) =>
        prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i)),
      );
    }
  };

  const handleRemove = (productId: number) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleCheckout = () => {
    alert("下单成功！");
    setCartItems([]);
  };

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px" }}>
      <h1
        style={{
          fontSize: 28,
          fontWeight: 700,
          marginBottom: 24,
          paddingBottom: 16,
          borderBottom: "2px solid #e5e5e5",
        }}
      >
        🛍️ 商品列表
      </h1>
      <ProductList products={allProducts} onAddToCart={handleAddToCart} />
      <Cart
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
