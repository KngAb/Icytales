
import { mockProducts } from "../../data/mockProduct";
import ProductCard from "../home/ProductCard";
import { ViewMode } from "../../pages/ShopLayout";


interface ProductGridProps {
  viewMode: ViewMode;
}

const ProductGrid = ({viewMode }: ProductGridProps) => {
  return (
    <div className={`shop-product-grid ${viewMode}-view`}>
      {mockProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
