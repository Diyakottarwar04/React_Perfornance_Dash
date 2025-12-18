import VirtualizedList from "./VirtualizedList";
import products from "../data/products";

export default function ProductsPage() {
  return (
    <>
      <h2>Virtualized Product List (10,000 Items)</h2>
      <VirtualizedList products={products} />
    </>
  );
}
