import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Select } from '@/components/ui';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { Company, ServiceType } from '@/types/company.types';

// Demo data
const DEMO_COMPANIES: Company[] = Array.from({ length: 50 }, (_, i) => ({
  id: `company-${i + 1}`,
  companyName: 'Cleanex pro',
  serviceName: 'Residential cleaning',
  serviceType: 'cleaning' as ServiceType,
  phoneNumber: '+968 12345678',
  emailAddress: `${
    [
      'olivia',
      'phoenix',
      'lana',
      'demi',
      'candice',
      'natali',
      'drew',
      'orlando',
      'andi',
      'kate',
    ][i % 10]
  }@untitledui.com`,
  numberOfStaff: 50,
  accountNumber: '37847657676',
  approvalStatus: 'approved',
}));

const SERVICE_NAMES: Record<ServiceType, string> = {
  cleaning: 'Cleaning',
  electrical: 'Electrical',
  plumbing: 'Plumbing',
  'rent-a-vehicle': 'Rent a Vehicle',
  'turf-booking': 'Turf Booking',
  'personal-driving-instructor': 'Personal Driving Instructor',
  'gas-cylinder-booking': 'Gas Cylinder Booking',
};

export default function CompanyList() {
  const navigate = useNavigate();
  const { serviceType } = useParams<{ serviceType: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  const serviceName =
    SERVICE_NAMES[serviceType as ServiceType] || 'Unknown Service';

  // Filter and sort
  const filteredCompanies = useMemo(() => {
    return DEMO_COMPANIES.filter(
      (company) =>
        company.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.emailAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
        company.phoneNumber.includes(searchQuery)
    );
  }, [searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredCompanies.length / parseInt(itemsPerPage));
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * parseInt(itemsPerPage),
    currentPage * parseInt(itemsPerPage)
  );

  const handleViewDetails = (companyId: string) => {
    navigate(`/manage-companies/${serviceType}/${companyId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'disapproved':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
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
        <span
          className="hover:text-primary cursor-pointer"
          onClick={() => navigate('/manage-companies')}
        >
          {serviceName}
        </span>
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
            onValueChange={setSortBy}
            options={[
              { value: 'name', label: 'Sort by Name' },
              { value: 'date', label: 'Sort by Date' },
              { value: 'status', label: 'Sort by Status' },
            ]}
            placeholder="Sort"
          />

          {/* Items per page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select
              value={itemsPerPage}
              onValueChange={setItemsPerPage}
              options={[
                { value: '10', label: '10' },
                { value: '25', label: '25' },
                { value: '50', label: '50' },
              ]}
            />
            <span className="text-sm text-gray-600">entries</span>
          </div>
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
                  Company Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Service Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Phone number
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Email address
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Number of Staff
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Account Number
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Approval Status
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedCompanies.map((company, index) => (
                <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {company.companyName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {company.serviceName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {company.phoneNumber}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {company.emailAddress}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {company.numberOfStaff}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {company.accountNumber}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium capitalize ${getStatusColor(
                        company.approvalStatus
                      )}`}
                    >
                      {company.approvalStatus}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button
                      onClick={() => handleViewDetails(company.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5 text-gray-600" />
                    </button>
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
    </DashboardLayout>
  );
}

