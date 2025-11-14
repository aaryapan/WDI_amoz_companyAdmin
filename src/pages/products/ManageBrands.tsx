import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, ToggleLeft, Search, Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Modal } from '@/components/ui';
import { AddBrandModal } from '@/components/brands/AddBrandModal';
import { EditBrandModal } from '@/components/brands/EditBrandModal';
import { Brand } from '@/types/category.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_BRANDS: Brand[] = Array.from({ length: 10 }, (_, i) => ({
  id: `brand-${i + 1}`,
  name: 'Cleanex',
  categories: ['category-1', 'category-2'],
  subCategories: ['sub-1', 'sub-2'],
  status: 'active',
}));

/**
 * ManageBrands Page
 * Manage product brands with category associations
 * Follows WDI Coding Standards
 */
export default function ManageBrands() {
  const navigate = useNavigate();
  const [brands, setBrands] = useState<Brand[]>(DEMO_BRANDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState('10');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  const handleToggleStatus = (brandId: string) => {
    setBrands((prev) =>
      prev.map((b) =>
        b.id === brandId ? { ...b, status: b.status === 'active' ? 'inactive' : 'active' } : b
      )
    );
  };

  const handleEdit = (brand: Brand) => {
    setEditingBrand(brand);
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
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Brands</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Product Category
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

      {/* Brands Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Brand Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Sub-Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {brands.map((brand, index) => (
                <tr key={brand.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">{index + 1}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{brand.name}</td>
                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-primary-light text-primary text-[12px] font-medium rounded">
                        Category 1
                      </span>
                      <span className="px-3 py-1 bg-primary-light text-primary text-[12px] font-medium rounded">
                        Category 2
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-primary-light text-primary text-[12px] font-medium rounded">
                        Category 1
                      </span>
                      <span className="px-3 py-1 bg-primary-light text-primary text-[12px] font-medium rounded">
                        Category 2
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEdit(brand)}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-light rounded transition-colors"
                        title="Edit Brand"
                      >
                        <Pencil className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(brand.id)}
                        className={`p-1.5 rounded transition-colors ${
                          brand.status === 'active'
                            ? 'text-primary hover:text-primary-dark hover:bg-primary-light'
                            : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                        }`}
                        title="Toggle Status"
                      >
                        <ToggleLeft className="w-5 h-5" />
                      </button>
                    </div>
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

      {/* Add Brand Modal */}
      <AddBrandModal open={showAddModal} onOpenChange={setShowAddModal} />

      {/* Edit Brand Modal */}
      {editingBrand && (
        <EditBrandModal
          open={!!editingBrand}
          onOpenChange={(open) => !open && setEditingBrand(null)}
          brand={editingBrand}
        />
      )}
    </DashboardLayout>
  );
}

