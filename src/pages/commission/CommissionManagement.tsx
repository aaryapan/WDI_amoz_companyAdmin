import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Select } from '@/components/ui';
import { CommissionModal } from '@/components/commission';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Pencil, Trash2 } from 'lucide-react';
import { Commission, CommissionFormData } from '@/types/commission.types';

// Demo data
const DEMO_COMMISSIONS: Commission[] = Array.from({ length: 50 }, (_, i) => ({
  id: `commission-${i + 1}`,
  fiveStarCommissionAmount: 'OMR 50',
  companyName: 'Pro Cleaner',
  serviceName: 'Cleaning',
  commissionPercentage: '20%',
}));

export default function CommissionManagement() {
  const navigate = useNavigate();
  const [commissions, setCommissions] = useState<Commission[]>(DEMO_COMMISSIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('company');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add');
  const [selectedCommission, setSelectedCommission] = useState<Commission | null>(
    null
  );

  // Filter and sort
  const filteredCommissions = useMemo(() => {
    return commissions.filter(
      (commission) =>
        commission.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        commission.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        commission.fiveStarCommissionAmount
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, commissions]);

  // Pagination
  const totalPages = Math.ceil(filteredCommissions.length / parseInt(itemsPerPage));
  const paginatedCommissions = filteredCommissions.slice(
    (currentPage - 1) * parseInt(itemsPerPage),
    currentPage * parseInt(itemsPerPage)
  );

  const handleAdd = () => {
    setModalMode('add');
    setSelectedCommission(null);
    setShowModal(true);
  };

  const handleEdit = (commission: Commission) => {
    setModalMode('edit');
    setSelectedCommission(commission);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this commission?')) {
      setCommissions((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleSave = (data: CommissionFormData) => {
    if (modalMode === 'add') {
      const newCommission: Commission = {
        id: `commission-${Date.now()}`,
        ...data,
      };
      setCommissions((prev) => [newCommission, ...prev]);
    } else if (selectedCommission) {
      setCommissions((prev) =>
        prev.map((c) =>
          c.id === selectedCommission.id ? { ...c, ...data } : c
        )
      );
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
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <span>Commission Management</span>
        <span>/</span>
        <span className="text-gray-900 font-medium">Manage Companies</span>
        <button
          onClick={() => navigate('/manage-service')}
          className="ml-auto text-sm text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-4">
          {/* Sort */}
          <Select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'company', label: 'Sort by Company' },
              { value: 'service', label: 'Sort by Service' },
              { value: 'amount', label: 'Sort by Amount' },
            ]}
            placeholder="Sort"
          />

          {/* Items per page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(e.target.value)}
              options={[
                { value: '10', label: '10' },
                { value: '25', label: '25' },
                { value: '50', label: '50' },
              ]}
            />
            <span className="text-sm text-gray-600">entries</span>
          </div>

          {/* Add Button */}
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
          >
            <span className="text-lg">+</span>
            Add
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  5 Star Commission Amount
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Company Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Service Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Commission Percentage
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedCommissions.map((commission, index) => (
                <tr key={commission.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {commission.fiveStarCommissionAmount}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {commission.companyName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {commission.serviceName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {commission.commissionPercentage}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEdit(commission)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(commission.id)}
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
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-[14px] font-medium transition-colors ${
                    currentPage === pageNum
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            {totalPages > 5 && currentPage < totalPages - 2 && (
              <>
                <span className="text-gray-500">...</span>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  className="w-8 h-8 rounded-lg text-[14px] font-medium text-gray-700 hover:bg-gray-100"
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Commission Modal */}
      <CommissionModal
        open={showModal}
        onOpenChange={setShowModal}
        onSave={handleSave}
        commission={selectedCommission}
        mode={modalMode}
      />
    </DashboardLayout>
  );
}

