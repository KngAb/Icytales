import React from 'react'
import { Star } from 'lucide-react';
import type {Product} from "../../types/product"

interface ProductInfoProps{
  product:Product;
}


const ProductInfo = ({product}: ProductInfoProps) => {
  return (
    <div className='product-info'>
      <div className="product-info-rating">
         <Star size={13} fill='#f5a623' color='#f5a623' />
          <Star size={13} fill='#f5a623' color='#f5a623' />
           <Star size={13} fill='#f5a623' color='#f5a623' />
            <Star size={13} fill='#f5a623' color='#f5a623' />
        <Star size={13} fill='#f5a623' color='#f5a623' />
        <span>({product.rating}/5)</span>
      </div>
      <h1>{product.name}</h1>
      <p className="product-info-price">
        ${product.price.toFixed(2)}
      </p>
    </div>
  )
}

export default ProductInfo