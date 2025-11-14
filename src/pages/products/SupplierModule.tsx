import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { ViewProductsModal } from '@/components/suppliers';
import { Supplier, SupplierProduct } from '@/types/supplier.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_PRODUCTS: SupplierProduct[] = Array.from({ length: 7 }, (_, i) => ({
  id: `product-${i + 1}`,
  name: 'Cleaner',
  image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=100&h=100&fit=crop',
}));

const DEMO_SUPPLIERS: Supplier[] = Array.from({ length: 10 }, (_, i) => ({
  id: `supplier-${i + 1}`,
  name: 'Al Qadri',
  email: 'salimmamri@gmail.com',
  phone: '+968 23456786',
  location: 'Lorem ipsum',
  products: DEMO_PRODUCTS,
  status: 'active',
}));

/**
 * SupplierModule Page
 * Main page for managing suppliers
 * Follows WDI Coding Standards
 */
export default function SupplierModule() {
  const navigate = useNavigate();
  const [suppliers] = useState<Supplier[]>(DEMO_SUPPLIERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  const handleAddSupplier = () => {
    navigate('/products/suppliers/add');
  };

  const handleViewProducts = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] mb-4">
        <span className="text-gray-600">Product & discount management</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Supplier module</span>
        <span className="text-gray-400">/</span>
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-end mb-6">
        <button
          onClick={handleAddSupplier}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Supplier
        </button>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between mb-4">
        {/* Search */}
        <div className="relative w-80">
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 px-4 pr-10 bg-white border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        <div className="flex items-center gap-4">
          {/* Sort */}
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-[14px] hover:bg-gray-50">
            Sort
            <span className="text-gray-400">▼</span>
          </button>

          {/* Show entries */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => setEntriesPerPage(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
            <span className="text-[14px] text-gray-600">entries</span>
          </div>

          {/* Filter */}
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-[14px] hover:bg-gray-50">
            Filter
            <span className="text-gray-400">▼</span>
          </button>
        </div>
      </div>

      {/* Suppliers Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Email address
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Phone number
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Products
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {suppliers.map((supplier, index) => (
                <tr key={supplier.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">{index + 1}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-primary text-[13px] font-medium">
                        {supplier.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <span className="text-[14px] text-gray-900">{supplier.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{supplier.email}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{supplier.location}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{supplier.phone}</td>
                  <td className="px-6 py-5">
                    <button
                      onClick={() => handleViewProducts(supplier)}
                      className="px-4 py-2 bg-primary text-white text-[14px] font-medium rounded-lg hover:bg-primary-dark transition-colors"
                    >
                      View Products
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <button className="flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium text-gray-600 hover:bg-gray-100 rounded">
            ← Previous
          </button>
          <div className="flex gap-1">
            {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
              <button
                key={index}
                className={`px-3 py-1 text-[14px] font-medium rounded ${
                  page === 1 ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
                disabled={page === '...'}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium text-gray-600 hover:bg-gray-100 rounded">
            Next →
          </button>
        </div>
      </div>

      {/* View Products Modal */}
      {selectedSupplier && (
        <ViewProductsModal
          open={!!selectedSupplier}
          onOpenChange={(open) => !open && setSelectedSupplier(null)}
          products={selectedSupplier.products}
          supplierName={selectedSupplier.name}
        />
      )}
    </DashboardLayout>
  );
}

