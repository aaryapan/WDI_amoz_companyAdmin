import React from 'react';
import { Avatar } from '@/components/ui';
import { Star } from 'lucide-react';
import { BookingDetails } from '@/types/customer.types';

interface BookingDetailsViewProps {
  booking: BookingDetails;
}

/**
 * BookingDetailsView Component
 * Displays detailed information about a booking
 * Follows WDI Coding Standards
 */
export const BookingDetailsView: React.FC<BookingDetailsViewProps> = ({ booking }) => {
  return (
    <div className="space-y-8">
      {/* Booking ID Badge */}
      <div className="inline-block px-6 py-2 bg-primary-light rounded-lg">
        <p className="text-[18px] font-semibold text-primary">{booking.bookingId}</p>
      </div>

      {/* Services */}
      <div>
        <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Services</h3>
        <div className="space-y-3">
          {booking.services.map((service, index) => (
            <div key={service.id} className="flex items-start justify-between">
              <div>
                <p className="text-[16px] font-medium text-gray-900">
                  {index + 1}. {service.name}
                </p>
                {service.description && (
                  <p className="text-[14px] text-gray-600 mt-1">{service.description}</p>
                )}
                <p className="text-[14px] text-gray-500 mt-1">
                  Quantity: {service.quantity}
                </p>
              </div>
              <p className="text-[16px] font-semibold text-gray-900">
                {service.price} {service.currency}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Company/Staff Details */}
      <div>
        <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Company/Staff Details</h3>
        <div className="space-y-4">
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Company Name</p>
            <p className="text-[16px] font-medium text-gray-900">
              {booking.companyDetails.name}
            </p>
          </div>
          <div>
            <p className="text-[14px] text-gray-600 mb-2">Staff Assigned</p>
            <div className="flex items-center gap-3 p-3 bg-primary-light rounded-lg w-fit">
              <Avatar
                src={booking.staffDetails.avatar}
                alt={booking.staffDetails.name}
                fallback={booking.staffDetails.name.charAt(0)}
                size="md"
              />
              <div>
                <p className="text-[16px] font-medium text-gray-900">
                  {booking.staffDetails.name}
                </p>
                {booking.staffDetails.bio && (
                  <p className="text-[14px] text-gray-600">{booking.staffDetails.bio}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rating/Reviews */}
      {booking.rating && (
        <div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Rating/Reviews</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-4 text-[14px]">
              <div>
                <p className="text-gray-600">Category</p>
                <p className="font-medium text-gray-900">{booking.rating.category}</p>
              </div>
              <div>
                <p className="text-gray-600">Service</p>
                <p className="font-medium text-gray-900">{booking.rating.service}</p>
              </div>
              <div>
                <p className="text-gray-600">Time</p>
                <p className="font-medium text-gray-900">{booking.rating.time}</p>
              </div>
              <div>
                <p className="text-gray-600">Date</p>
                <p className="font-medium text-gray-900">{booking.rating.date}</p>
              </div>
            </div>

            {/* Review Card */}
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < booking.rating!.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-[14px] font-medium text-gray-900">
                      ({booking.rating.rating}/5)
                    </span>
                  </div>
                  <p className="text-[14px] font-medium text-gray-900">
                    {booking.rating.reviewer}
                  </p>
                  <p className="text-[12px] text-gray-500">{booking.rating.date}</p>
                </div>
              </div>
              <p className="text-[14px] text-gray-700 leading-relaxed">
                {booking.rating.reviewText}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Payment */}
      {booking.payment && (
        <div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Payment</h3>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Payment Mode</p>
              <p className="text-[16px] font-medium text-gray-900">
                {booking.payment.mode || '-'}
              </p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Payment Status</p>
              <p className="text-[16px] font-medium text-gray-900">
                {booking.payment.status || '-'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

