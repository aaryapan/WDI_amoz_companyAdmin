import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { AssignConfirmationModal, AssignProviderModal, BookingDetailsPanel } from '@/components/bookings';
import { Booking, Provider } from '@/types/booking.types';
import { ROUTES } from '@/Routes/routes';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Avatar } from '@/components/ui';

// Demo data
const DEMO_NEW_BOOKINGS: Booking[] = Array.from({ length: 10 }, (_, i) => ({
  id: `booking-${i + 1}`,
  bookingId: '#4656767',
  customer: {
    id: `customer-${i + 1}`,
    name: 'Al Qadri',
    avatar: '',
  },
  category: 'Home Cleaning',
  time: '10 am - 3 pm',
  date: '12 July 2024',
  address: 'abcd lorem ipsum',
  assignStatus: 'pending',
  acceptanceStatus: 'pending',
}));

const DEMO_COMPLETED_BOOKINGS: Booking[] = Array.from({ length: 10 }, (_, i) => ({
  id: `completed-${i + 1}`,
  bookingId: '#4656767',
  customer: {
    id: `customer-${i + 1}`,
    name: 'Al Qadri',
    avatar: '',
  },
  category: 'Home Cleaning',
  time: '10 am - 3 pm',
  date: '12 July 2024',
  address: 'abcd lorem ipsum',
  assignStatus: 'assigned',
  acceptanceStatus: 'completed',
  provider: {
    id: `provider-${i + 1}`,
    name: 'Shhair sheikh',
  },
}));

const DEMO_PROVIDERS: Provider[] = Array.from({ length: 8 }, (_, i) => ({
  id: `provider-${i + 1}`,
  name: 'Shhair sheikh',
  avatar: '',
}));

type TabType = 'new' | 'completed';

/**
 * ManageBookings Component
 * Main booking management with tabs for new and completed bookings
 * Follows WDI Coding Standards
 */
export default function ManageBookings() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('new');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showProviderModal, setShowProviderModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);

  const [showDetailsPanel, setShowDetailsPanel] = useState(false);

  const bookings = activeTab === 'new' ? DEMO_NEW_BOOKINGS : DEMO_COMPLETED_BOOKINGS;

  const handleAssignClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowProviderModal(true);
  };

  const handleProviderSelect = (providerId: string) => {
    setSelectedProvider(providerId);
    setShowProviderModal(false);
    setShowConfirmModal(true);
  };

  const handleConfirmAssign = () => {
    console.log('Assign booking:', selectedBooking?.id, 'to provider:', selectedProvider);
    // In production: API call to assign booking
    setShowConfirmModal(false);
    setSelectedBooking(null);
    setSelectedProvider('');
  };

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowDetailsPanel(true);
  };

  const getStatusBadge = (status: string) => {
    const isCompleted = status === 'completed';
    return (
      <span
        className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${
          isCompleted
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        }`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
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
        <span className="text-gray-600">Cleaning Service Booking</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/services')}
          className="text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Cleaning Service Booking</h1>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex gap-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('new')}
            className={`pb-3 text-[16px] font-medium transition-colors relative ${
              activeTab === 'new'
                ? 'text-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            New Bookings
            {activeTab === 'new' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-3 text-[16px] font-medium transition-colors relative ${
              activeTab === 'completed'
                ? 'text-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Completed Bookings
            {activeTab === 'completed' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Booking ID
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Customer
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Time
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Address
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Assign Status
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Acceptance Status
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {bookings.map((booking, index) => (
                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.bookingId}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={booking.customer.avatar}
                        alt={booking.customer.name}
                        fallback={booking.customer.name.substring(0, 2).toUpperCase()}
                        size="sm"
                      />
                      <span className="text-[14px] text-gray-900">
                        {booking.customer.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.category}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{booking.time}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">{booking.date}</td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.address}
                  </td>
                  <td className="px-6 py-5">{getStatusBadge(booking.assignStatus)}</td>
                  <td className="px-6 py-5">{getStatusBadge(booking.acceptanceStatus)}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleViewBooking(booking)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="w-5 h-5 text-gray-600" />
                      </button>
                      {activeTab === 'new' && (
                        <button
                          onClick={() => handleAssignClick(booking)}
                          className="px-3 py-1.5 bg-gray-900 text-white text-[13px] font-medium rounded hover:bg-gray-800 transition-colors"
                        >
                          Assign/change
                        </button>
                      )}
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

      {/* Modals */}
      <AssignProviderModal
        open={showProviderModal}
        onOpenChange={setShowProviderModal}
        onAssign={handleProviderSelect}
        providers={DEMO_PROVIDERS}
      />

      <AssignConfirmationModal
        open={showConfirmModal}
        onOpenChange={setShowConfirmModal}
        onConfirm={handleConfirmAssign}
      />

      {/* Booking Details Panel */}
      {selectedBooking && (
        <BookingDetailsPanel
          isOpen={showDetailsPanel}
          onClose={() => {
            setShowDetailsPanel(false);
            setSelectedBooking(null);
          }}
          booking={{
            ...selectedBooking,
            phoneNumber: '+968 9123 4567',
            email: 'alqadri@email.com',
            notes: 'Please bring cleaning supplies. The apartment has 3 bedrooms.',
            amount: 250,
            currency: 'OMR',
          }}
        />
      )}
    </DashboardLayout>
  );
}

