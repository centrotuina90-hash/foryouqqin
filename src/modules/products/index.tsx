/**
 * Ultimate Modular Products Module - Level 10 Schema & Event Driven Catalog Manager
 * Uses Zod schemas, FormBuilder, DataGrid, plus live ProductService proxying.
 */

import React, { useState } from 'react';
import { useProductStore } from '../../stores/productStore';
import { usePanelStore } from '../../stores/panelStore';
import { useShopStore } from '../../stores/shopStore';
import { Product } from '../../types';
import { ProductEvents, InventoryEvents, NotificationEvents, eventBus } from '../../events';
import { productSchemaMeta } from '../../schemas';
import DataGrid from '../../components/ui/DataGrid';
import { ProductService } from '../../services/product.service';

// De-coupled sub-components
import ProductsHeader from './components/ProductsHeader';
import ProductsTabs from './components/ProductsTabs';
import ProductForm from './components/ProductForm';

export default function ProductsView() {
  const { products, productFilter, setProductFilter, addProduct } = useProductStore();
  const { togglePreview } = usePanelStore();
  const { settings } = useShopStore();
  const [isCreating, setIsCreating] = useState(false);

  const currencySymbol = settings.currencySymbol || '€';

  // Filter products by tabs status
  const filteredProducts = products.filter((p) => {
    if (productFilter !== 'All' && p.status !== productFilter) return false;
    return true;
  });

  // Handle active creation submissions
  const handleCreateSubmit = async (formData: any) => {
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      title: formData.title,
      description: formData.description || '',
      vendor: formData.vendor,
      type: formData.type || 'High-End Leather',
      status: formData.status || 'active',
      price: Number(formData.price),
      sku: formData.sku,
      inventory: Number(formData.inventory),
      inventoryByLocation: { 'Main Warehouse': Number(formData.inventory) },
      images: ['wallet'],
      collections: [],
      tags: [],
    };

    // 1. Commit and sync with Service Proxy
    addProduct(newProd);
    await ProductService.saveProducts([...products, newProd]);

    // 2. Transmit changes to asynchronous EventBus for real-time decoupled listeners
    eventBus.emit(ProductEvents.UPDATED, newProd);
    eventBus.emit(InventoryEvents.CHANGED, { sku: newProd.sku, value: newProd.inventory });
    eventBus.emit(NotificationEvents.CREATED, {
      text: `📦 新入库商品 [${newProd.title}]，货号: ${newProd.sku}，配额: ${newProd.inventory} Pcs`
    });

    setIsCreating(false);
  };

  if (isCreating) {
    return (
      <ProductForm 
        onBack={() => setIsCreating(false)}
        onSubmit={handleCreateSubmit}
      />
    );
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Decoupled title section */}
      <ProductsHeader onAddClick={() => setIsCreating(true)} />

      {/* Decoupled tabs filter bar */}
      <ProductsTabs 
        productFilter={productFilter}
        setProductFilter={setProductFilter}
        filteredCount={filteredProducts.length}
      />

      {/* Fully dynamic DataGrid governed by schemas */}
      <DataGrid
        columns={productSchemaMeta.columns}
        records={filteredProducts}
        searchPlaceholder="检索商品标题、条码、品牌供应商、类型..."
        currencySymbol={currencySymbol}
        onRowClick={(p) => togglePreview('product', p.id)}
      />
    </div>
  );
}
