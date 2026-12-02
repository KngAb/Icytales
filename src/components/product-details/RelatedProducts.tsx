
import { mockProducts } from "../../data/mockProduct";
import ProductCard from "../home/ProductCard";
import type { Product } from "../../types/product";

interface RelatedProductsProps {
  currentProductId: number;
}

const RelatedProducts = ({
  currentProductId
}: RelatedProductsProps) => {

  const relatedProducts = mockProducts.filter(
    (product) => product.id !== currentProductId
  );

  return (
    <section className="related-products">
      <div className="related-products-heading">
        <h2>Related <span>Products</span></h2>
        <p>You may also like these delicious flavours</p>
      </div>

      <div className="related-products-grid">
        {relatedProducts.slice(0, 4).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
};

export default RelatedProducts;
