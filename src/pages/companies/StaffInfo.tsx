import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Select } from '@/components/ui';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, FileText, ExternalLink } from 'lucide-react';
import { StaffDetails, ServiceLog, ServiceType } from '@/types/company.types';

// Demo data
const DEMO_STAFF: StaffDetails = {
  id: 'staff-1',
  companyName: 'Cleanex pro',
  name: 'Olivia Rhye',
  emailAddress: 'olivia@gmail.com',
  phoneNumber: '+968 6543345',
  experience: '3+',
  rating: 4.5,
  isActive: true,
  avatar: undefined,
  serviceCategories: ['Home Cleaning', 'Home Cleaning', 'Home Cleaning', 'Home Cleaning'],
  documents: [{ id: '1', name: 'Oman National ID', size: '200 KB' }],
};

const DEMO_SERVICE_LOGS: ServiceLog[] = Array.from({ length: 50 }, (_, i) => ({
  id: `log-${i + 1}`,
  bookingId: '#BK-787676',
  customerName: 'Al- sadiq',
  category: 'Residential cleaning',
  serviceDate: '12 Apr 2025',
  rating: 4.5,
  feedback: 'lorem ipsum dolor sit amet, conwenter',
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

export default function StaffInfo() {
  const navigate = useNavigate();
  const { serviceType, companyId } = useParams<{
    serviceType: string;
    companyId: string;
    staffId: string;
  }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  const serviceName =
    SERVICE_NAMES[serviceType as ServiceType] || 'Unknown Service';

  // Filter and sort service logs
  const filteredLogs = useMemo(() => {
    return DEMO_SERVICE_LOGS.filter(
      (log) =>
        log.bookingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredLogs.length / parseInt(itemsPerPage));
  const paginatedLogs = filteredLogs.slice(
    (currentPage - 1) * parseInt(itemsPerPage),
    currentPage * parseInt(itemsPerPage)
  );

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

      {/* Tabs */}
      <div className="flex items-center gap-8 mb-6 border-b border-gray-200">
        <button
          onClick={() => navigate(`/manage-companies/${serviceType}/${companyId}`)}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Company Details
        </button>
        <button className="pb-3 px-1 text-[15px] font-medium text-primary transition-colors relative">
          Staff Details
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        </button>
      </div>

      {/* Staff Info Card */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
            <span className="text-2xl font-semibold text-gray-600">
              {DEMO_STAFF.name.charAt(0)}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-1">
              {DEMO_STAFF.name}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Email Address</p>
            <p className="text-[15px] text-gray-900 font-medium">
              {DEMO_STAFF.emailAddress}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Phone Number</p>
            <p className="text-[15px] text-gray-900 font-medium">
              {DEMO_STAFF.phoneNumber}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Rating</p>
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="text-[15px] text-gray-900 font-medium">
                ({DEMO_STAFF.rating})
              </span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Experience</p>
            <p className="text-[15px] text-gray-900 font-medium">
              {DEMO_STAFF.experience}
            </p>
          </div>
        </div>
      </div>

      {/* Service Categories */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Service Categories
        </h2>
        <div className="flex flex-wrap gap-3">
          {DEMO_STAFF.serviceCategories.map((category, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-cyan-50 text-gray-900 rounded-lg text-[14px] font-medium"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Documents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEMO_STAFF.documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4"
            >
              <div className="bg-white p-2 rounded-lg">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-[14px] text-gray-900 font-medium">{doc.name}</p>
                <p className="text-[12px] text-gray-600">{doc.size}</p>
              </div>
              <button className="p-2 hover:bg-white rounded-lg transition-colors">
                <ExternalLink className="w-4 h-4 text-primary" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Service Logs */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Service Logs</h2>

        {/* Controls */}
        <div className="flex items-center justify-between gap-4 mb-4">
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
                { value: 'date', label: 'Sort by Date' },
                { value: 'rating', label: 'Sort by Rating' },
                { value: 'customer', label: 'Sort by Customer' },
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
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Booking ID
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Customer Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Service Date
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  rating
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                  Feedback
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedLogs.map((log, index) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {log.bookingId}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {log.customerName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {log.category}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {log.serviceDate}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-[14px] text-gray-900">
                        ({log.rating})
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {log.feedback}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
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

