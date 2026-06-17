import React from 'react';
import { Plus } from 'lucide-react';

interface DiscountsHeaderProps {
  onAddClick: () => void;
}

export default function DiscountsHeader({ onAddClick }: DiscountsHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 pb-3">
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#888]">
          Artisan Growth & Promotions
        </span>
        <h2 className="text-sm font-bold tracking-tight text-[#111] font-mono uppercase">
          促销优待与折扣凭证管辖 (Discounts Ledger)
        </h2>
      </div>
      <button
        onClick={onAddClick}
        className="bg-neutral-900 hover:bg-black text-white hover:shadow-md text-[10px] px-3.5 py-1.5 rounded font-bold font-mono uppercase tracking-widest flex items-center space-x-1.5 transition-all"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>添加营销渠道码</span>
      </button>
    </div>
  );
}
