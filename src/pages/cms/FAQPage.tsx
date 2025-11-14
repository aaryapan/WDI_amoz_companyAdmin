import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { FAQModal } from '@/components/cms';
import { FAQ } from '@/types/cms.types';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Pencil } from 'lucide-react';
import { Select } from '@/components/ui';

// Demo data
const DEMO_FAQS: FAQ[] = Array.from({ length: 10 }, (_, i) => ({
  id: `faq-${i + 1}`,
  title: 'Cleaning',
  answer: 'Home Cleaning',
  isActive: i % 2 === 0, // Alternating active/inactive for demo
  createdDate: '10 Jan 2024',
  lastUpdated: '15 Jan 2024',
}));

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'title', label: 'By Title' },
];

const SHOW_OPTIONS = [
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
];

/**
 * FAQPage Component
 * Manage FAQ questions and answers
 * Follows WDI Coding Standards
 */
export default function FAQPage() {
  const navigate = useNavigate();
  const [faqs, setFaqs] = useState(DEMO_FAQS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [selectedFAQ, setSelectedFAQ] = useState<FAQ | null>(null);

  const handleEdit = (faq: FAQ) => {
    setSelectedFAQ(faq);
    setShowModal(true);
  };

  const handleSave = (faq: FAQ) => {
    if (selectedFAQ) {
      // Update existing
      setFaqs((prev) =>
        prev.map((f) => (f.id === faq.id ? faq : f))
      );
    } else {
      // Add new
      setFaqs((prev) => [...prev, faq]);
    }
  };

  const handleToggleActive = (id: string) => {
    setFaqs((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isActive: !f.isActive } : f))
    );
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
        <button
          onClick={() => navigate('/cms')}
          className="text-gray-600 hover:underline"
        >
          FAQ
        </button>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CMS</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Search and Controls */}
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
              value={sortBy}
              onChange={setSortBy}
              options={SORT_OPTIONS}
              className="w-[150px]"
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
          </div>
        </div>

        {/* Filter (placeholder) */}
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-[14px] text-gray-700 hover:bg-gray-50 transition-colors">
          <span>Filter</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide w-[100px]">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Title
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Answer
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide w-[150px]">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {faqs.map((faq, index) => (
                <tr key={faq.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {faq.title}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {faq.answer}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEdit(faq)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-5 h-5 text-gray-600" />
                      </button>
                      
                      {/* On/Off Toggle Switch */}
                      <button
                        onClick={() => handleToggleActive(faq.id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                          faq.isActive ? 'bg-primary' : 'bg-gray-300'
                        }`}
                        title={faq.isActive ? 'Active - Click to deactivate' : 'Inactive - Click to activate'}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            faq.isActive ? 'translate-x-6' : 'translate-x-1'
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

      {/* FAQ Modal */}
      <FAQModal
        open={showModal}
        onOpenChange={setShowModal}
        onSave={handleSave}
        faq={selectedFAQ}
      />
    </DashboardLayout>
  );
}

