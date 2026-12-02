import React from 'react'
import ShopToolbar from '../components/shop/ShopToolbar'
import ShopSidebar from '../components/shop/ShopSidebar'
import ProductGrid from '../components/shop/ProductGrid'
import PageHeader from '../components/common/PageHeader';
import "../components/shop/Shop.css"
import { useState } from 'react';
import { mockGelato, mockProducts } from '../data/mockProduct';

export type ViewMode = "grid" | "list";

const ShopLayout = () => {
    const [viewMode, setViewMode] = useState<ViewMode>("grid");
   
  return (
    <main className='shop-page'>
        <PageHeader title="Shop Layout 03" currentPage='Shop' />
        <section className="shop-section">
            <ShopToolbar resultCount={mockProducts.length} viewMode={viewMode} setViewMode={setViewMode} />
            <div className="shop-layout">
                <ShopSidebar />
                <div className="shop-main">
                    <ProductGrid viewMode={viewMode} />
                </div>

            </div>
        </section>
    </main>
  )
}

export default ShopLayout