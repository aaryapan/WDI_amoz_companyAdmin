import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { CustomerBooking } from '@/types/customer.types';

interface CustomerBookingHistoryProps {
  bookings: CustomerBooking[];
  customerId: string;
}

/**
 * CustomerBookingHistory Component
 * Table displaying customer's booking history
 * Follows WDI Coding Standards
 */
export const CustomerBookingHistory: React.FC<CustomerBookingHistoryProps> = ({
  bookings,
  customerId,
}) => {
  const navigate = useNavigate();

  const handleViewDetails = (bookingId: string) => {
    navigate(`/customers/${customerId}/bookings/${bookingId}`);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                SR No
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Booking ID
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Service
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Time
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Assigned Company
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Assigned Staff
              </th>
              <th className="px-4 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bookings.map((booking, index) => (
              <tr key={booking.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 text-[14px] text-gray-900">{index + 1}</td>
                <td className="px-4 py-4 text-[14px] font-medium text-primary">
                  {booking.bookingId}
                </td>
                <td className="px-4 py-4 text-[14px] text-gray-900">{booking.category}</td>
                <td className="px-4 py-4 text-[14px] text-gray-900">{booking.service}</td>
                <td className="px-4 py-4 text-[14px] text-gray-900">{booking.time}</td>
                <td className="px-4 py-4 text-[14px] text-gray-900">{booking.date}</td>
                <td className="px-4 py-4 text-[14px] text-gray-900">{booking.assignedCompany}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Avatar
                      src={booking.assignedStaff.avatar}
                      alt={booking.assignedStaff.name}
                      fallback={booking.assignedStaff.name.charAt(0)}
                      size="sm"
                      className="bg-primary-light"
                    />
                    <span className="text-[14px] text-gray-900">
                      {booking.assignedStaff.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <button
                    onClick={() => handleViewDetails(booking.id)}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
        <button className="flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium text-gray-600 hover:bg-gray-100 rounded">
          ← Previous
        </button>
        <div className="flex gap-1">
          {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
            <button
              key={index}
              className={`px-3 py-1 text-[14px] font-medium rounded ${
                page === 1
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              disabled={page === '...'}
            >
              {page}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium text-gray-600 hover:bg-gray-100 rounded">
          Next →
        </button>
      </div>
    </div>
  );
};

