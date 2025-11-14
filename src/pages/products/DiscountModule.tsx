import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2, Plus } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Discount } from '@/types/discount.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_DISCOUNTS: Discount[] = Array.from({ length: 10 }, (_, i) => ({
  id: `discount-${i + 1}`,
  code: 'MEGA50%',
  campaignName: 'Diwali 2025',
  percentage: 50,
  maxRedeemableAmount: 1000,
  duration: 30,
  applicableOn: '12 July 2024',
  numberOfUses: 100,
  startDate: '12 July 2024',
  endDate: '12 July 2024',
  createdBy: {
    id: 'user-1',
    name: 'Al Qadri',
    avatar: '',
    role: 'Admin',
  },
  status: 'active',
  appliedTo: {
    type: 'category',
    ids: ['cat-1', 'cat-2'],
  },
}));

/**
 * DiscountModule Page
 * Main page for managing discounts
 * Follows WDI Coding Standards
 */
export default function DiscountModule() {
  const navigate = useNavigate();
  const [discounts] = useState<Discount[]>(DEMO_DISCOUNTS);

  const handleAddDiscount = () => {
    navigate('/products/discounts/add');
  };

  const handleViewDiscount = (discountId: string) => {
    // Navigate to view discount details
    console.log('View discount:', discountId);
  };

  const handleEditDiscount = (discountId: string) => {
    navigate(`/products/discounts/${discountId}/edit`);
  };

  const handleDeleteDiscount = (discountId: string) => {
    // Show confirmation modal and delete
    console.log('Delete discount:', discountId);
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
        <span className="text-gray-600">Discount Module</span>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Discount</h1>
        <button
          onClick={handleAddDiscount}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Product Category
        </button>
      </div>

      {/* Discounts Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Code
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Campaign Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Start date
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  End date
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Created By
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {discounts.map((discount, index) => (
                <tr key={discount.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">{index + 1}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{discount.code}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{discount.campaignName}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{discount.startDate}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{discount.endDate}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-primary text-[13px] font-medium">
                        {discount.createdBy.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-[14px] text-gray-900 font-medium">
                          {discount.createdBy.name}
                        </p>
                        <p className="text-[12px] text-gray-500">{discount.createdBy.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleViewDiscount(discount.id)}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-light rounded transition-colors"
                        title="View Discount"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleEditDiscount(discount.id)}
                        className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary-light rounded transition-colors"
                        title="Edit Discount"
                      >
                        <Pencil className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteDiscount(discount.id)}
                        className="p-1.5 text-gray-400 hover:text-accent hover:bg-red-50 rounded transition-colors"
                        title="Delete Discount"
                      >
                        <Trash2 className="w-5 h-5" />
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
    </DashboardLayout>
  );
}

