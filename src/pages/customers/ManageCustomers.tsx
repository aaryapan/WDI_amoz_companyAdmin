import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, ToggleLeft, Trash2 } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Avatar } from '@/components/ui';
import { DeleteCustomerModal } from '@/components/customers';
import { Customer } from '@/types/customer.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_CUSTOMERS: Customer[] = Array.from({ length: 10 }, (_, i) => ({
  id: `customer-${i + 1}`,
  name: 'Al Qadri',
  email: i === 0 ? 'olivia@untitledu.com' : `user${i}@untitledu.com`,
  phone: '+968 12345678',
  joinedDate: '12 July 2024',
  status: 'active',
  avatar: '',
}));

/**
 * ManageCustomers Page
 * Main page for managing customers with table view
 * Follows WDI Coding Standards
 */
export default function ManageCustomers() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState<Customer[]>(DEMO_CUSTOMERS);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const handleViewCustomer = (customerId: string) => {
    navigate(`/customers/${customerId}`);
  };

  const handleToggleStatus = (customerId: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' }
          : c
      )
    );
  };

  const handleDeleteClick = (customer: Customer) => {
    setSelectedCustomer(customer);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = (reason: string) => {
    if (selectedCustomer) {
      setCustomers((prev) => prev.filter((c) => c.id !== selectedCustomer.id));
      console.log(`Deleted customer ${selectedCustomer.name} for reason: ${reason}`);
    }
  };

  return (
    <>
      <DashboardLayout
        onNotificationClick={() => {}}
        onViewProfile={() => {}}
        onLogout={() => navigate(ROUTES.LOGIN)}
        hasUnreadNotifications={false}
      >
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[31px] font-semibold text-gray-900">Manage Customers</h1>
        </div>

        {/* Customers Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                    SR No.
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                    Phone number
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                    Email address
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                    Joined date
                  </th>
                  <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {customers.map((customer, index) => (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 text-[14px] text-gray-900">{index + 1}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={customer.avatar}
                          alt={customer.name}
                          fallback={customer.name.substring(0, 2).toUpperCase()}
                          size="sm"
                          className="bg-primary-light"
                        />
                        <span className="text-[14px] font-medium text-gray-900">
                          {customer.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[14px] text-gray-900">{customer.phone}</td>
                    <td className="px-4 py-4 text-[14px] text-gray-900">{customer.email}</td>
                    <td className="px-4 py-4 text-[14px] text-gray-900">
                      {customer.joinedDate}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleViewCustomer(customer.id)}
                          className="text-gray-400 hover:text-primary transition-colors"
                          title="View Customer"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleToggleStatus(customer.id)}
                          className={`transition-colors ${
                            customer.status === 'active'
                              ? 'text-primary hover:text-primary-dark'
                              : 'text-gray-400 hover:text-gray-600'
                          }`}
                          title="Toggle Status"
                        >
                          <ToggleLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(customer)}
                          className="text-gray-400 hover:text-accent transition-colors"
                          title="Delete Customer"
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

      {/* Delete Customer Modal */}
      <DeleteCustomerModal
        open={showDeleteModal}
        onOpenChange={setShowDeleteModal}
        customerName={selectedCustomer?.name}
        onConfirm={handleDeleteConfirm}
      />
    </>
  );
}

