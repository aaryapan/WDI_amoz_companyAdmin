import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Feedback } from '@/types/feedback.types';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Eye, Star } from 'lucide-react';
import { Select } from '@/components/ui';

// Demo data
const DEMO_FEEDBACK: Feedback[] = Array.from({ length: 10 }, (_, i) => ({
  id: `feedback-${i + 1}`,
  feedbackId: `#FB-${1000 + i}`,
  customerName: 'John Doe',
  category: i % 2 === 0 ? ('Product' as const) : ('Service' as const),
  rating: ((i % 5) + 1) as 1 | 2 | 3 | 4 | 5,
  subject: 'Great experience with the service',
  message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. The service was excellent and the staff was very professional.',
  date: '10 Jan 2024',
  status: (i % 2 === 0 ? 'pending' : 'reviewed') as 'pending' | 'reviewed',
  email: 'john.doe@email.com',
  phoneNumber: '+968 9123 4567',
}));

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'reviewed', label: 'Reviewed' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
];

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Categories' },
  { value: 'Product', label: 'Product' },
  { value: 'Service', label: 'Service' },
  { value: 'App', label: 'App' },
  { value: 'Support', label: 'Support' },
  { value: 'Other', label: 'Other' },
];

const SHOW_OPTIONS = [
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
];

/**
 * ManageFeedback Component
 * Main page for managing customer feedback
 * Follows WDI Coding Standards
 */
export default function ManageFeedback() {
  const navigate = useNavigate();
  const { serviceType } = useParams<{ serviceType: string }>();
  const [feedbackList] = useState(DEMO_FEEDBACK);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState('10');

  const handleViewDetails = (feedback: Feedback) => {
    navigate(`/feedback/${serviceType}/${feedback.id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'reviewed':
        return 'bg-blue-100 text-blue-700';
      case 'resolved':
        return 'bg-green-100 text-green-700';
      case 'closed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Feedback</h1>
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
              placeholder="Search feedback..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>

          {/* Category Filter */}
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={CATEGORY_OPTIONS}
            className="w-[150px]"
          />

          {/* Status Filter */}
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            options={STATUS_OPTIONS}
            className="w-[120px]"
          />

          {/* Show */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-600">Show</span>
            <Select
              value={itemsPerPage}
              onChange={setItemsPerPage}
              options={SHOW_OPTIONS}
              className="w-[80px]"
            />
          </div>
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
                  Feedback ID
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Customer Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Rating
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Subject
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {feedbackList.map((feedback, index) => (
                <tr key={feedback.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {feedback.feedbackId}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {feedback.customerName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {feedback.category}
                  </td>
                  <td className="px-6 py-5">{renderStars(feedback.rating)}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900 max-w-[200px] truncate">
                    {feedback.subject}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {feedback.date}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${getStatusColor(
                        feedback.status
                      )}`}
                    >
                      {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button
                      onClick={() => handleViewDetails(feedback)}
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

