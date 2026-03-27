import { Product } from "../types";

export const products: Product[] = [
  {
    id: 1,
    name: "笔记本",
    price: 0.1,
    image: "/img/notebook.png",
    category: "文具",
  },
  { id: 2, name: "钢笔", price: 0.2, image: "/img/pen.png", category: "文具" },
  {
    id: 3,
    name: "橡皮擦",
    price: 0.3,
    image: "/img/eraser.png",
    category: "文具",
  },
  {
    id: 4,
    name: "直尺",
    price: 19.99,
    image: "/img/ruler.png",
    category: "文具",
  },
  {
    id: 5,
    name: "双肩包",
    price: 49.95,
    image: "/img/backpack.png",
    category: "箱包",
  },
  { id: 6, name: "笔袋", price: 9.9, image: "/img/case.png", category: "箱包" },
  {
    id: 7,
    name: "马克笔套装",
    price: 14.85,
    image: "/img/markers.png",
    category: "文具",
  },
  {
    id: 8,
    name: "固体胶",
    price: 3.33,
    image: "/img/glue.png",
    category: "文具",
  },
];
