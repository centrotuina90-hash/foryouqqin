/**
 * Ultimate Modular Customers Module - Level 10 Schema & Event Driven CRM
 * Uses Zod validation, FormBuilder, DataGrid, plus live CustomerService proxying.
 */

import React, { useState } from 'react';
import { useCustomerStore } from '../../stores/customerStore';
import { usePanelStore } from '../../stores/panelStore';
import { useShopStore } from '../../stores/shopStore';
import { Customer } from '../../types';
import { CustomerEvents, NotificationEvents, eventBus } from '../../events';
import { customerSchemaMeta } from '../../schemas';
import DataGrid from '../../components/ui/DataGrid';
import { CustomerService } from '../../services/customer.service';

// De-coupled sub-components
import CustomersHeader from './components/CustomersHeader';
import CustomersTabs from './components/CustomersTabs';
import CustomerForm from './components/CustomerForm';

export default function CustomersView() {
  const { customers, customerFilter, setCustomerFilter, addCustomer } = useCustomerStore();
  const { togglePreview } = usePanelStore();
  const { settings } = useShopStore();
  const [isCreating, setIsCreating] = useState(false);

  const currencySymbol = settings.currencySymbol || '€';

  // Apply stores segmentation
  const filteredCustomers = customers.filter((c) => {
    if (customerFilter !== 'All' && c.segment !== customerFilter) return false;
    return true;
  });

  const handleCreateSubmit = async (formData: any) => {
    const freshCustomer: Customer = {
      id: `cust-${Date.now()}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone || '',
      ordersCount: 0,
      totalSpent: 0,
      tags: ['Manual Add'],
      segment: formData.segment || 'All',
      company: formData.company || '',
      notes: formData.notes || ''
    };

    // 1. Commit and sync with Service Proxy
    addCustomer(freshCustomer);
    await CustomerService.saveCustomers([...customers, freshCustomer]);

    // 2. Transmit changes to asynchronous EventBus for real-time decoupled listeners
    eventBus.emit(CustomerEvents.CREATED, freshCustomer);
    eventBus.emit(NotificationEvents.CREATED, {
      text: `👤 新注册客户: [${freshCustomer.firstName} ${freshCustomer.lastName}]，群组: ${freshCustomer.segment}`
    });

    setIsCreating(false);
  };

  if (isCreating) {
    return (
      <CustomerForm 
        onBack={() => setIsCreating(false)}
        onSubmit={handleCreateSubmit}
      />
    );
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Decoupled header card */}
      <CustomersHeader onAddClick={() => setIsCreating(true)} />

      {/* Decoupled tabs filter bar */}
      <CustomersTabs 
        customerFilter={customerFilter}
        setCustomerFilter={setCustomerFilter}
        filteredCount={filteredCustomers.length}
      />

      {/* Fully dynamic DataGrid governed by schemas */}
      <DataGrid
        columns={customerSchemaMeta.columns}
        records={filteredCustomers}
        searchPlaceholder="检索客户姓名、账户电子邮件、关联实体机构、备注信息..."
        currencySymbol={currencySymbol}
        onRowClick={(c) => togglePreview('customer', c.id)}
      />
    </div>
  );
}
