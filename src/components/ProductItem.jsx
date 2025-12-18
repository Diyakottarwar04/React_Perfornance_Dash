import { memo } from "react";

function ProductItem({ product }) {
  return (
    <div className="product-item">
      🛒 {product.name}
    </div>
  );
}

export default memo(ProductItem);
