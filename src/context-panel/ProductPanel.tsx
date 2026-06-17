import React from 'react';
import { Product } from '../types';
import { MOCK_PRODUCT_SVGS } from '../data/mockData';

interface ProductPanelProps {
  activeProduct: Product;
  handleModifyStock: (amt: number) => void;
  handlePriceChange: (newPrice: number) => void;
}

export default function ProductPanel({
  activeProduct,
  handleModifyStock,
  handlePriceChange,
}: ProductPanelProps) {
  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#e3e3e3] p-4 rounded-lg flex flex-col items-center text-center space-y-3 shadow-xs">
        <div className="w-16 h-16 border border-neutral-200 bg-neutral-50 rounded flex items-center justify-center p-2.5">
          <div dangerouslySetInnerHTML={{ __html: MOCK_PRODUCT_SVGS[activeProduct.images[0] as keyof typeof MOCK_PRODUCT_SVGS || 'wallet'] }} />
        </div>
        <div>
          <h3 className="font-bold text-sm leading-snug">{activeProduct.title}</h3>
          <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{activeProduct.sku} | {activeProduct.vendor}</p>
        </div>
      </div>

      {/* Stock room controller */}
      <div className="bg-white border border-[#e3e3e3] p-3.5 rounded-lg space-y-3">
        <h4 className="font-bold text-[10px] font-mono uppercase tracking-widest text-[#616161]">SYSTEM LOCATION STOCK</h4>
        <div className="flex items-center justify-between font-mono bg-neutral-50 p-2.5 rounded border border-neutral-200">
          <span className="font-medium text-black">Main Atelier Stock</span>
          <span className="font-extrabold text-sm">{activeProduct.inventory} units</span>
        </div>

        {/* Stock adjuster values */}
        <div className="flex space-x-2">
          <button 
            onClick={() => handleModifyStock(-5)}
            disabled={activeProduct.inventory <= 0}
            className="shopify-btn-secondary flex-1 py-1.5 font-bold hover:bg-neutral-50 disabled:opacity-50 text-center"
          >
            Remove 5
          </button>
          <button 
            onClick={() => handleModifyStock(5)}
            className="shopify-btn-primary flex-1 py-1.5 font-bold text-center"
          >
            Restock +5
          </button>
        </div>
      </div>

      {/* Price editor option */}
      <div className="bg-white border border-[#e3e3e3] p-3.5 rounded-lg space-y-2.5">
        <h4 className="font-bold text-[10px] font-mono uppercase tracking-widest text-[#616161]">FAST PRICING EDITOR</h4>
        <div>
          <label className="block text-[9px] font-mono text-neutral-400 mb-1 uppercase">Price (€)</label>
          <div className="relative">
            <span className="absolute left-2.5 top-2 text-[#616161]">€</span>
            <input
              type="number"
              value={activeProduct.price}
              onChange={(e) => handlePriceChange(Number(e.target.value))}
              className="w-full bg-neutral-50 text-xs text-[#1a1a1a] border border-neutral-300 rounded px-3 py-1.5 pl-6.5 font-mono focus:outline-none focus:ring-1 focus:ring-black pr-3 font-semibold"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
