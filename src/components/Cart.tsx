"use client";

import { CartItem as CartItemType } from "../types";
import CartItemRow from "./CartItem";
import { calculateCartTotal, formatPrice } from "../utils/price";

interface CartProps {
  items: CartItemType[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onCheckout: () => void;
}

export default function Cart({
  items,
  onUpdateQuantity,
  onRemove,
  onCheckout,
}: CartProps) {
  const total = calculateCartTotal(
    items.map((i) => ({ price: i.product.price, quantity: i.quantity })),
  );

  if (items.length === 0) {
    return (
      <div
        style={{
          padding: 32,
          color: "#999",
          textAlign: "center",
          fontSize: 16,
          marginTop: 32,
        }}
      >
        🛒 购物车是空的，快去选购吧
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: 40,
        background: "#fff",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #e8e8e8",
      }}
    >
      <h2
        style={{
          fontSize: 22,
          fontWeight: 700,
          marginTop: 0,
          marginBottom: 16,
        }}
      >
        🛒 购物车
      </h2>
      {items.map((item) => (
        <CartItemRow
          key={item.product.id}
          item={item}
          onUpdateQuantity={onUpdateQuantity}
          onRemove={onRemove}
        />
      ))}
      <div
        style={{
          marginTop: 20,
          paddingTop: 16,
          borderTop: "2px solid #e5e5e5",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700 }}>
          合计：<span style={{ color: "#e53e3e" }}>{formatPrice(total)}</span>
        </span>
        <button
          onClick={onCheckout}
          style={{
            padding: "10px 32px",
            backgroundColor: "#e53e3e",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          结算
        </button>
      </div>
    </div>
  );
}
