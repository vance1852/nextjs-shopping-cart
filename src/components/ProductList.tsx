"use client";

import { Product } from "../types";
import { formatPrice, yuanToFen } from "../utils/price";

interface ProductListProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function ProductList({
  products,
  onAddToCart,
}: ProductListProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 20,
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{
            background: "#fff",
            border: "1px solid #e8e8e8",
            padding: 20,
            borderRadius: 12,
            transition: "box-shadow 0.2s",
            cursor: "pointer",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 600 }}>
            {product.name}
          </h3>
          <div
            style={{
              color: "#e53e3e",
              fontWeight: 700,
              fontSize: 20,
              marginBottom: 12,
            }}
          >
            {formatPrice(yuanToFen(product.price))}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            style={{
              width: "100%",
              padding: "8px 0",
              backgroundColor: "#3b82f6",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            加入购物车
          </button>
        </div>
      ))}
    </div>
  );
}
