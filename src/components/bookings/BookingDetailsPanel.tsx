import { Booking } from '@/types/booking.types';
import { Avatar } from '@/components/ui';
import { Calendar, Clock, MapPin, User, Phone, Mail, DollarSign, X } from 'lucide-react';

interface BookingDetailsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
}

/**
 * BookingDetailsPanel Component
 * Slide-out panel showing booking details
 * Follows WDI Coding Standards
 */
export const BookingDetailsPanel: React.FC<BookingDetailsPanelProps> = ({
  isOpen,
  onClose,
  booking,
}) => {
  if (!booking) return null;

  const getStatusBadge = (status: string) => {
    const isCompleted = status === 'completed';
    const isAssigned = status === 'assigned';
    return (
      <span
        className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${
          isCompleted
            ? 'bg-green-100 text-green-700'
            : isAssigned
            ? 'bg-blue-100 text-blue-700'
            : 'bg-yellow-100 text-yellow-700'
        }`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slide-out Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-[20px] font-semibold text-gray-900 mb-2">
                Booking {booking.bookingId}
              </h2>
              <div className="flex items-center gap-3">
                {getStatusBadge(booking.acceptanceStatus)}
                {getStatusBadge(booking.assignStatus)}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Customer Information Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Customer Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar
                    src={booking.customer.avatar}
                    alt={booking.customer.name}
                    fallback={booking.customer.name.substring(0, 2).toUpperCase()}
                    size="md"
                  />
                  <div>
                    <p className="text-[15px] font-medium text-gray-900">
                      {booking.customer.name}
                    </p>
                    <p className="text-[13px] text-gray-600">Customer</p>
                  </div>
                </div>

                {booking.phoneNumber && (
                  <div className="flex items-center gap-3 pt-2">
                    <Phone className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Phone Number</p>
                      <p className="text-[14px] text-gray-900">{booking.phoneNumber}</p>
                    </div>
                  </div>
                )}

                {booking.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Email</p>
                      <p className="text-[14px] text-gray-900">{booking.email}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Provider Information Card */}
            {booking.provider && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                  Provider Information
                </h3>
                <div className="flex items-center gap-4">
                  <Avatar
                    src={booking.provider.avatar}
                    alt={booking.provider.name}
                    fallback={booking.provider.name.substring(0, 2).toUpperCase()}
                    size="md"
                  />
                  <div>
                    <p className="text-[15px] font-medium text-gray-900">
                      {booking.provider.name}
                    </p>
                    <p className="text-[13px] text-gray-600">Service Provider</p>
                  </div>
                </div>
              </div>
            )}

            {/* Booking Details Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Booking Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Service Type</p>
                    <p className="text-[14px] text-gray-900">{booking.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Date</p>
                    <p className="text-[14px] text-gray-900">{booking.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Time</p>
                    <p className="text-[14px] text-gray-900">{booking.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Address</p>
                    <p className="text-[14px] text-gray-900">{booking.address}</p>
                  </div>
                </div>

                {booking.amount && (
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Amount</p>
                      <p className="text-[14px] text-gray-900 font-medium">
                        {booking.currency} {booking.amount}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Notes Card */}
            {booking.notes && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="text-[16px] font-semibold text-gray-900 mb-3">
                  Additional Notes
                </h3>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  {booking.notes}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

