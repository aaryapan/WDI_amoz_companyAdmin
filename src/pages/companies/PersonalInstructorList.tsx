import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Select } from '@/components/ui';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { PersonalInstructor } from '@/types/instructor.types';

// Demo data
const DEMO_INSTRUCTORS: PersonalInstructor[] = Array.from({ length: 50 }, (_, i) => ({
  id: `instructor-${i + 1}`,
  name: 'Al Qadri',
  gender: 'Male' as const,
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
  avatar: undefined,
  isActive: true,
}));

export default function PersonalInstructorList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter and sort
  const filteredInstructors = useMemo(() => {
    return DEMO_INSTRUCTORS.filter(
      (instructor) =>
        instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instructor.emailAddress.toLowerCase().includes(searchQuery.toLowerCase()) ||
        instructor.phoneNumber.includes(searchQuery)
    );
  }, [searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredInstructors.length / parseInt(itemsPerPage));
  const paginatedInstructors = filteredInstructors.slice(
    (currentPage - 1) * parseInt(itemsPerPage),
    currentPage * parseInt(itemsPerPage)
  );

  const handleViewDetails = (instructorId: string) => {
    navigate(`/manage-companies/personal-driving-instructor/${instructorId}`);
  };

  const handleToggleActive = (instructorId: string) => {
    console.log('Toggle instructor active:', instructorId);
    // In a real app, call API to toggle active status
  };

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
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
          Personal Driving Instructor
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
                  Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Gender
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Phone number
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Email address
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedInstructors.map((instructor, index) => (
                <tr key={instructor.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">
                          {getInitials(instructor.name)}
                        </span>
                      </div>
                      <span className="text-[14px] text-gray-900">
                        {instructor.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {instructor.gender}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {instructor.phoneNumber}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {instructor.emailAddress}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleViewDetails(instructor.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleToggleActive(instructor.id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                          instructor.isActive ? 'bg-primary' : 'bg-gray-300'
                        }`}
                        title={
                          instructor.isActive
                            ? 'Active - Click to deactivate'
                            : 'Inactive - Click to activate'
                        }
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            instructor.isActive ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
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
    </DashboardLayout>
  );
}

