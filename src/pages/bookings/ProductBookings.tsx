import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { AddDeliveryDateModal, ProductBookingDetailsPanel } from '@/components/bookings';
import { ProductBooking, ProductBookingStatus } from '@/types/productBooking.types';
import { ROUTES } from '@/Routes/routes';
import { Eye, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Select } from '@/components/ui';

// Demo data
const DEMO_PRODUCT_BOOKINGS: ProductBooking[] = Array.from({ length: 10 }, (_, i) => ({
  id: `product-booking-${i + 1}`,
  bookingId: '#4656767',
  productName: 'Cleaner',
  purchaseType: 'Online',
  category: 'Cleaning',
  subCategory: 'Floor Cleaning',
  customerName: 'Al Fatiqar',
  status: 'packed' as ProductBookingStatus,
  deliveryDate: i % 2 === 0 ? '15 Dec 2024' : undefined,
  productImage: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400',
  quantity: 2,
  price: 50,
  currency: 'OMR',
  orderDate: '10 Dec 2024',
  address: 'Muscat, Oman - Al Khuwair South, Street 18, Building 123',
  phoneNumber: '+968 9123 4567',
  email: 'alfatiqar@email.com',
  notes: 'Please deliver between 2-5 PM. Handle with care.',
}));

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'packed', label: 'Packed' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

/**
 * ProductBookings Component
 * Manages product bookings/orders
 * Follows WDI Coding Standards
 */
export default function ProductBookings() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [bookings, setBookings] = useState(DEMO_PRODUCT_BOOKINGS);
  const [selectedBooking, setSelectedBooking] = useState<ProductBooking | null>(null);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showDetailsPanel, setShowDetailsPanel] = useState(false);

  const handleStatusChange = (bookingId: string, newStatus: ProductBookingStatus) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      )
    );
  };

  const handleAddDeliveryDate = (booking: ProductBooking) => {
    setSelectedBooking(booking);
    setShowDateModal(true);
  };

  const handleSaveDeliveryDate = (date: string) => {
    if (selectedBooking) {
      setBookings((prev) =>
        prev.map((booking) =>
          booking.id === selectedBooking.id ? { ...booking, deliveryDate: date } : booking
        )
      );
    }
  };

  const handleViewDetails = (booking: ProductBooking) => {
    setSelectedBooking(booking);
    setShowDetailsPanel(true);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'packed':
        return 'text-blue-600';
      case 'shipped':
        return 'text-purple-600';
      case 'delivered':
        return 'text-green-600';
      case 'cancelled':
        return 'text-red-600';
      default:
        return 'text-yellow-600';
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

      {/* Product Bookings Table */}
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
                  Product Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Purchase Type
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Sub-Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Customer Name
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
              {bookings.map((booking, index) => (
                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.bookingId}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.productName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.purchaseType}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.category}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.subCategory}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {booking.customerName}
                  </td>
                  <td className="px-6 py-5">
                    <Select
                      value={booking.status}
                      onChange={(value) =>
                        handleStatusChange(booking.id, value as ProductBookingStatus)
                      }
                      options={STATUS_OPTIONS}
                      className={`text-[14px] font-medium ${getStatusColor(booking.status)}`}
                    />
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleViewDetails(booking)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleAddDeliveryDate(booking)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-gray-900 text-white text-[13px] font-medium rounded hover:bg-gray-800 transition-colors"
                        title="Add delivery date"
                      >
                        <Calendar className="w-4 h-4" />
                        Add delivery date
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

      {/* Add Delivery Date Modal */}
      <AddDeliveryDateModal
        open={showDateModal}
        onOpenChange={setShowDateModal}
        onSave={handleSaveDeliveryDate}
        currentDate={selectedBooking?.deliveryDate}
      />

      {/* Product Booking Details Panel */}
      {selectedBooking && (
        <ProductBookingDetailsPanel
          isOpen={showDetailsPanel}
          onClose={() => {
            setShowDetailsPanel(false);
            setSelectedBooking(null);
          }}
          booking={selectedBooking}
        />
      )}
    </DashboardLayout>
  );
}

