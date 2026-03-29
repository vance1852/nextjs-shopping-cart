"use client";

import { CartItem as CartItemType } from "../types";
import { calculateLineTotal, formatPrice, yuanToFen } from "../utils/price";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

const btnStyle: React.CSSProperties = {
  width: 28,
  height: 28,
  borderRadius: 6,
  border: "1px solid #d1d5db",
  background: "#fff",
  fontSize: 16,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export default function CartItemRow({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemProps) {
  const lineTotal = calculateLineTotal(item.product.price, item.quantity);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 0",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <div>
        <strong style={{ fontSize: 15 }}>{item.product.name}</strong>
        <div style={{ color: "#888", fontSize: 13, marginTop: 2 }}>
          单价：{formatPrice(yuanToFen(item.product.price))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button
          style={btnStyle}
          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
        >
          −
        </button>
        <span style={{ minWidth: 24, textAlign: "center", fontWeight: 600 }}>
          {item.quantity}
        </span>
        <button
          style={btnStyle}
          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
        >
          +
        </button>
        <span
          style={{
            minWidth: 80,
            textAlign: "right",
            fontWeight: 600,
            color: "#e53e3e",
          }}
        >
          {formatPrice(lineTotal)}
        </span>
        <button
          onClick={() => onRemove(item.product.id)}
          style={{
            padding: "4px 12px",
            border: "1px solid #d1d5db",
            borderRadius: 6,
            background: "#fff",
            color: "#666",
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          删除
        </button>
      </div>
    </div>
  );
}
