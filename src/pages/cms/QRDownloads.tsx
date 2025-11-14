import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { QRDownload } from '@/types/cms.types';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Select } from '@/components/ui';

// Demo data
const DEMO_QR_DOWNLOADS: QRDownload[] = Array.from({ length: 10 }, (_, i) => ({
  id: `qr-${i + 1}`,
  name: 'Al Win',
  vendorId: '254685A11',
  qrCode: 'https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=Example',
  emailId: 'candice@untitledu.com',
  downloads: [20, 152, 111, 30, 2, 0, 50, 70, 100, 100][i],
  location: 'Dhofar',
  createdDate: new Date().toISOString(),
}));

const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'downloads', label: 'Downloads' },
  { value: 'date', label: 'Date' },
];

const SHOW_OPTIONS = [
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
];

/**
 * QRDownloads Component
 * Manage QR codes for downloads
 * Follows WDI Coding Standards
 */
export default function QRDownloads() {
  const navigate = useNavigate();
  const [qrDownloads] = useState(DEMO_QR_DOWNLOADS);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(qrDownloads.length / parseInt(itemsPerPage));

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
          QR Downloads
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

        <div className="flex items-center gap-4">
          {/* Filter */}
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-[14px] text-gray-700 hover:bg-gray-50 transition-colors">
            Filter
          </button>

          {/* Add QR Button */}
          <button
            onClick={() => navigate('/cms/qr-downloads/add')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add QR
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide w-[80px]">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Vendor id
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide w-[120px]">
                  QR
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Email id
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide w-[150px]">
                  No. of downloads
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Location
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {qrDownloads.map((qr, index) => (
                <tr key={qr.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {qr.name}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {qr.vendorId}
                  </td>
                  <td className="px-6 py-5">
                    <img
                      src={qr.qrCode}
                      alt="QR Code"
                      className="w-12 h-12"
                    />
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {qr.emailId}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {qr.downloads}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {qr.location}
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
            {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1.5 text-[14px] rounded-lg transition-colors ${
                  currentPage === i + 1
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

