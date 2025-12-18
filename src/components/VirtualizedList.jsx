import { useState, useMemo } from "react";
import ProductItem from "./ProductItem";

const ITEM_HEIGHT = 60;
const VIEWPORT_HEIGHT = 400;

export default function VirtualizedList({ products }) {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.floor(scrollTop / ITEM_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ITEM_HEIGHT);
  const endIndex = startIndex + visibleCount;

  const visibleItems = useMemo(
    () => products.slice(startIndex, endIndex),
    [products, startIndex, endIndex]
  );

  return (
    <div
      className="scroll-box"
      style={{ height: VIEWPORT_HEIGHT, overflowY: "auto" }}
      onScroll={(e) => setScrollTop(e.target.scrollTop)}
    >
      <div style={{ height: products.length * ITEM_HEIGHT }}>
        <div style={{ transform: `translateY(${startIndex * ITEM_HEIGHT}px)` }}>
          {visibleItems.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
