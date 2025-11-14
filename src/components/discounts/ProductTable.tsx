import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ProductOption } from '@/types/discount.types';

interface ProductTableProps {
  products: ProductOption[];
  onToggle: (id: string) => void;
}

/**
 * ProductTable Component
 * Table with checkboxes for product selection with search and filter
 * Follows WDI Coding Standards
 */
export const ProductTable: React.FC<ProductTableProps> = ({ products, onToggle }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      {/* Search and Filter Bar */}
      <div className="flex items-center justify-between mb-4">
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

        <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg text-[14px] hover:bg-gray-50">
          Filter
          <span className="text-gray-400">▼</span>
        </button>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left w-12">
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-primary focus:ring-primary rounded"
                    onChange={(e) => {
                      // Select/deselect all
                      filteredProducts.forEach((p) => {
                        if ((e.target.checked && !p.selected) || (!e.target.checked && p.selected)) {
                          onToggle(p.id);
                        }
                      });
                    }}
                  />
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Product Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Sub-Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Image
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredProducts.map((product, index) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5">
                    <input
                      type="checkbox"
                      checked={product.selected}
                      onChange={() => onToggle(product.id)}
                      className="w-5 h-5 text-primary focus:ring-primary rounded"
                    />
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">{index + 1}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{product.name}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{product.category}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{product.subCategory}</td>
                  <td className="px-6 py-5">
                    <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden border border-gray-200">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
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
    </div>
  );
};

