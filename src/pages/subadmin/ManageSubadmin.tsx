import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Subadmin } from '@/types/subadmin.types';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Eye, Pencil, Trash2, Plus } from 'lucide-react';
import { Select } from '@/components/ui';

// Demo data
const DEMO_SUBADMINS: Subadmin[] = Array.from({ length: 10 }, (_, i) => ({
  id: `subadmin-${i + 1}`,
  adminId: '#BK-6564',
  firstName: 'Atif',
  lastName: 'Husain',
  email: 'atif@gmail.com',
  gender: 'Male' as const,
  access: 'Manage User' as const,
  accessCount: 2,
  phoneNumber: '+968 9123 4567',
  address: 'Muscat, Oman',
  dateAdded: '10 Jan 2024',
  status: 'active' as const,
}));

const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'date', label: 'Date Added' },
];

const SHOW_OPTIONS = [
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
  { value: '100', label: '100' },
];

/**
 * ManageSubadmin Component
 * Main page for managing sub-admins
 * Follows WDI Coding Standards
 */
export default function ManageSubadmin() {
  const navigate = useNavigate();
  const [subadmins, setSubadmins] = useState(DEMO_SUBADMINS);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState('10');

  const handleEdit = (subadmin: Subadmin) => {
    navigate(`/subadmin/${subadmin.id}/edit`);
  };

  const handleAdd = () => {
    navigate('/subadmin/add');
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this sub-admin?')) {
      setSubadmins((prev) => prev.filter((s) => s.id !== id));
    }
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
        <span className="text-gray-600">Manage Subadmin</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Subadmin</h1>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative w-[300px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-600">Sort</span>
            <Select
              value="name"
              onChange={() => {}}
              options={SORT_OPTIONS}
              className="w-[120px]"
            />
          </div>

          {/* Show */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-600">Show</span>
            <Select
              value={itemsPerPage}
              onChange={setItemsPerPage}
              options={SHOW_OPTIONS}
              className="w-[80px]"
            />
            <span className="text-[14px] text-gray-600">entries</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Filter */}
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-[14px] text-gray-700 hover:bg-gray-50 transition-colors">
            Filter
          </button>

          {/* Add Sub-admin */}
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Sub-admin
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Admin ID
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  First Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Last Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Gender
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Access
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {subadmins.map((subadmin, index) => (
                <tr key={subadmin.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {subadmin.adminId}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {subadmin.firstName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {subadmin.lastName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {subadmin.email}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {subadmin.gender}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[13px] font-medium bg-cyan-100 text-cyan-700">
                        {subadmin.access}
                      </span>
                      {subadmin.accessCount && (
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gray-200 text-[12px] font-medium text-gray-700">
                          +{subadmin.accessCount}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleEdit(subadmin)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(subadmin.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && setCurrentPage(page)}
                disabled={page === '...'}
                className={`px-3 py-1.5 text-[14px] rounded-lg transition-colors ${
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${page === '...' ? 'cursor-default hover:bg-transparent' : ''}`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </DashboardLayout>
  );
}

