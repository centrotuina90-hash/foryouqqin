import React from 'react';
import { Plus } from 'lucide-react';

interface OrdersHeaderProps {
  onAddClick: () => void;
}

export default function OrdersHeader({ onAddClick }: OrdersHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 pb-3">
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#888]">
          Order Fulfillment Console
        </span>
        <h2 className="text-sm font-bold tracking-tight text-[#111] font-mono uppercase">
          销售合同与物理履约 (Sales Ledger)
        </h2>
      </div>
      <button
        onClick={onAddClick}
        className="bg-neutral-900 hover:bg-black text-white hover:shadow-md text-[10px] px-3.5 py-1.5 rounded font-bold font-mono uppercase tracking-widest flex items-center space-x-1.5 transition-all"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>创建草拟单</span>
      </button>
    </div>
  );
}
