import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { productZodSchema, productSchemaMeta } from '../../../schemas';
import FormBuilder from '../../../components/ui/FormBuilder';

interface ProductFormProps {
  onBack: () => void;
  onSubmit: (formData: any) => void;
}

export default function ProductForm({ onBack, onSubmit }: ProductFormProps) {
  return (
    <div className="max-w-xl mx-auto bg-white border border-neutral-250 rounded-lg p-5 shadow-md space-y-4 animate-fadeIn">
      <div className="flex items-center space-x-2 border-b border-neutral-100 pb-3">
        <button
          onClick={onBack}
          className="p-1 hover:bg-neutral-100 rounded text-neutral-400 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h2 className="text-xs font-mono font-bold uppercase tracking-tight text-neutral-900">
            上架新品条目 (Atelier Product Entry)
          </h2>
          <p className="text-[10px] text-neutral-455 font-sans">
            由系统底层 Zod 数据模型自动生成的动态对账表单页
          </p>
        </div>
      </div>

      <FormBuilder
        fields={productSchemaMeta.fields}
        zodSchema={productZodSchema}
        initialData={{ title: '', vendor: 'Atelier Paris', price: 120, inventory: 40, sku: `SKU-ATL-${Date.now().toString().slice(-4)}`, status: 'active' }}
        onSubmit={onSubmit}
        onCancel={onBack}
        submitLabel="立即发布 (Publish Item)"
      />
    </div>
  );
}
