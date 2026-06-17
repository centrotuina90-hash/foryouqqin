import React from 'react';
import { Plus } from 'lucide-react';

interface ProductsHeaderProps {
  onAddClick: () => void;
}

export default function ProductsHeader({ onAddClick }: ProductsHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 pb-3">
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#888]">
          Atelier Catalog Control
        </span>
        <h2 className="text-sm font-bold tracking-tight text-[#111] font-mono uppercase">
          商品目录及库存控制 (Products Hub)
        </h2>
      </div>
      <button
        onClick={onAddClick}
        className="bg-neutral-900 hover:bg-black text-white hover:shadow-md text-[10px] px-3.5 py-1.5 rounded font-bold font-mono uppercase tracking-widest flex items-center space-x-1.5 transition-all"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>上架新商品</span>
      </button>
    </div>
  );
}
