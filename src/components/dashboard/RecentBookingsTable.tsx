import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Avatar } from '@/components/ui';

interface Booking {
  id: string;
  customer: {
    name: string;
    avatar?: string;
  };
  service: string;
  provider: string;
  dateTime: string;
  status: 'completed' | 'booked/paid' | 'cancelled' | 'in progress';
  amount: string;
}

interface RecentBookingsTableProps {
  bookings?: Booking[];
}

const DEMO_BOOKINGS: Booking[] = [
  {
    id: '#4456767',
    customer: { name: 'Al Dudi' },
    service: 'Home Cleaning',
    provider: 'Clean pro services',
    dateTime: '12 July 2024 - 10:00 Am',
    status: 'completed',
    amount: 'OMR 250',
  },
  {
    id: '#4456767',
    customer: { name: 'Al Dudi' },
    service: 'Plumbing Repair',
    provider: 'Fixit Plumbing',
    dateTime: '12 July 2024 - 10:00 Am',
    status: 'booked/paid',
    amount: 'OMR 250',
  },
  {
    id: '#4456767',
    customer: { name: 'Al Dudi' },
    service: 'Electrical Work',
    provider: 'Assembled gpz',
    dateTime: '12 July 2024 - 10:00 Am',
    status: 'cancelled',
    amount: 'OMR 250',
  },
  {
    id: '#4456767',
    customer: { name: 'Al Dudi' },
    service: 'Plumbing Repair',
    provider: 'Fixit Plumbing',
    dateTime: '12 July 2024 - 10:00 Am',
    status: 'in progress',
    amount: 'OMR 250',
  },
  {
    id: '#4456767',
    customer: { name: 'Al Dudi' },
    service: 'Home Cleaning',
    provider: 'Clean pro services',
    dateTime: '12 July 2024 - 10:00 Am',
    status: 'cancelled',
    amount: 'OMR 250',
  },
];

const getStatusColor = (status: Booking['status']) => {
  const colors = {
    completed: 'bg-green-50 text-green-700',
    'booked/paid': 'bg-blue-50 text-blue-700',
    cancelled: 'bg-red-50 text-red-700',
    'in progress': 'bg-yellow-50 text-yellow-700',
  };
  return colors[status];
};

/**
 * RecentBookingsTable Component
 * Displays a table of recent bookings
 * Follows WDI Coding Standards
 */
export const RecentBookingsTable: React.FC<RecentBookingsTableProps> = ({
  bookings = DEMO_BOOKINGS,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-gray-200">
        <h2 className="text-[18px] font-semibold text-gray-900">Recent Bookings</h2>
        <button className="text-[14px] font-medium text-primary hover:text-primary-dark">
          View All
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Booking ID
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Service
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Provider
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Date & Time
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {bookings.map((booking, index) => (
              <tr key={`${booking.id}-${index}`} className="hover:bg-gray-50">
                <td className="px-5 py-4 text-[14px] text-gray-900">{booking.id}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <Avatar
                      src={booking.customer.avatar}
                      alt={booking.customer.name}
                      fallback={booking.customer.name.charAt(0)}
                      size="sm"
                    />
                    <span className="text-[14px] text-gray-900">{booking.customer.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-[14px] text-gray-900">{booking.service}</td>
                <td className="px-5 py-4 text-[14px] text-gray-900">{booking.provider}</td>
                <td className="px-5 py-4 text-[14px] text-gray-900">{booking.dateTime}</td>
                <td className="px-5 py-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-5 py-4 text-[14px] font-medium text-gray-900">{booking.amount}</td>
                <td className="px-5 py-4">
                  <button className="text-gray-400 hover:text-primary">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-200">
        <p className="text-[14px] text-gray-600">Showing 1 to 5 of 42 Entries</p>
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
      </div>
    </div>
  );
};

