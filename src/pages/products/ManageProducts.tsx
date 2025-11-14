import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, ToggleLeft, Search, Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Product } from '@/types/product.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_PRODUCTS: Product[] = Array.from({ length: 10 }, (_, i) => ({
  id: `product-${i + 1}`,
  name: 'Lorem ipsum',
  category: 'Cleaning',
  subCategory: 'Home Cleaning',
  price: 250,
  currency: 'OMR',
  image: `https://images.unsplash.com/photo-1585421514738-01798e348b17?w=200&h=200&fit=crop&auto=format&q=80`,
  dateAdded: '12 July 2024',
  rating: 4.5,
  totalReviews: 2849,
  stock: 2500,
  threshold: 25,
  isReturnable: true,
  isExchangeable: false,
  status: 'active',
}));

/**
 * ManageProducts Page
 * Main page for managing products with table view
 * Follows WDI Coding Standards
 */
export default function ManageProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [entriesPerPage, setEntriesPerPage] = useState('10');

  const handleViewProduct = (productId: string) => {
    navigate(`/products/${productId}`);
  };

  const handleEditProduct = (productId: string) => {
    navigate(`/products/${productId}/edit`);
  };

  const handleToggleStatus = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' }
          : p
      )
    );
  };

  const handleAddProduct = () => {
    navigate('/products/add');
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
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Product</h1>
        <button
          onClick={handleAddProduct}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Product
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
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-[14px] hover:bg-gray-50">
              Sort
              <span className="text-gray-400">▼</span>
            </button>
          </div>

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

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Sub-Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Product Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Image
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Date Added
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Rating
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">{index + 1}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{product.category}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{product.subCategory}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">{product.name}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {product.currency} {product.price}
                  </td>
                  <td className="px-6 py-5">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{product.dateAdded}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-[16px]">★</span>
                      <span>({product.rating})</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleViewProduct(product.id)}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-light rounded transition-colors"
                        title="View Product"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleEditProduct(product.id)}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-light rounded transition-colors"
                        title="Edit Product"
                      >
                        <Pencil className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(product.id)}
                        className={`p-1.5 rounded transition-colors ${
                          product.status === 'active'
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
                  page === 1
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-gray-100'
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
    </DashboardLayout>
  );
}

