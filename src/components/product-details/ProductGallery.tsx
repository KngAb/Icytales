import React from 'react'
import type {Product} from "../../types/product";

interface ProductGalleryProps{
  product: Product;
}

const ProductGallery = ({product}: ProductGalleryProps) => {
  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <img src={product.image} alt={product.name} />
      </div>
    </div>
  )
}

export default ProductGallery