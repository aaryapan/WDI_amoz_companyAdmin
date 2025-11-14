import { ProductBooking } from '@/types/productBooking.types';
import { Calendar, Clock, MapPin, User, Phone, Mail, DollarSign, Package, X } from 'lucide-react';

interface ProductBookingDetailsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  booking: ProductBooking | null;
}

/**
 * ProductBookingDetailsPanel Component
 * Slide-out panel showing product booking details
 * Follows WDI Coding Standards
 */
export const ProductBookingDetailsPanel: React.FC<ProductBookingDetailsPanelProps> = ({
  isOpen,
  onClose,
  booking,
}) => {
  if (!booking) return null;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'packed':
        return 'bg-blue-100 text-blue-700';
      case 'shipped':
        return 'bg-purple-100 text-purple-700';
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-yellow-100 text-yellow-700';
    }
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
                Order {booking.bookingId}
              </h2>
              <span
                className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${getStatusColor(
                  booking.status
                )}`}
              >
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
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
            {/* Product Image */}
            {booking.productImage && (
              <div className="w-full h-[200px] bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={booking.productImage}
                  alt={booking.productName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Product Information Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Product Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Package className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Product Name</p>
                    <p className="text-[14px] text-gray-900 font-medium">{booking.productName}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[12px] text-gray-600 mb-1">Category</p>
                    <p className="text-[14px] text-gray-900">{booking.category}</p>
                  </div>
                  <div>
                    <p className="text-[12px] text-gray-600 mb-1">Sub-Category</p>
                    <p className="text-[14px] text-gray-900">{booking.subCategory}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[12px] text-gray-600 mb-1">Purchase Type</p>
                    <p className="text-[14px] text-gray-900">{booking.purchaseType}</p>
                  </div>
                  {booking.quantity && (
                    <div>
                      <p className="text-[12px] text-gray-600 mb-1">Quantity</p>
                      <p className="text-[14px] text-gray-900">{booking.quantity}</p>
                    </div>
                  )}
                </div>

                {booking.price && (
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Price</p>
                      <p className="text-[14px] text-gray-900 font-medium">
                        {booking.currency} {booking.price}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Customer Information Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Customer Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Customer Name</p>
                    <p className="text-[14px] text-gray-900">{booking.customerName}</p>
                  </div>
                </div>

                {booking.phoneNumber && (
                  <div className="flex items-center gap-3">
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

            {/* Order Details Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Order Details
              </h3>
              <div className="space-y-4">
                {booking.orderDate && (
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Order Date</p>
                      <p className="text-[14px] text-gray-900">{booking.orderDate}</p>
                    </div>
                  </div>
                )}

                {booking.deliveryDate && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Delivery Date</p>
                      <p className="text-[14px] text-gray-900">{booking.deliveryDate}</p>
                    </div>
                  </div>
                )}

                {booking.address && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Delivery Address</p>
                      <p className="text-[14px] text-gray-900">{booking.address}</p>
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

