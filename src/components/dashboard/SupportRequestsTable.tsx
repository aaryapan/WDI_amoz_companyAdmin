import React from 'react';
import { ExternalLink } from 'lucide-react';

interface SupportRequest {
  id: number;
  message: string;
  email: string;
}

interface SupportRequestsTableProps {
  requests?: SupportRequest[];
}

const DEMO_REQUESTS: SupportRequest[] = [
  {
    id: 1,
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    email: 'abcd@gmai.com',
  },
  {
    id: 2,
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    email: 'abcd@gmai.com',
  },
  {
    id: 3,
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    email: 'abcd@gmai.com',
  },
  {
    id: 4,
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    email: 'abcd@gmai.com',
  },
  {
    id: 5,
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    email: 'abcd@gmai.com',
  },
];

/**
 * SupportRequestsTable Component
 * Displays a table of support requests
 * Follows WDI Coding Standards
 */
export const SupportRequestsTable: React.FC<SupportRequestsTableProps> = ({
  requests = DEMO_REQUESTS,
}) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-gray-200">
        <h2 className="text-[18px] font-semibold text-gray-900">Support Requests</h2>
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
                Sr No
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Message
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Email ID
              </th>
              <th className="px-5 py-3 text-left text-[12px] font-semibold text-gray-600 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.map((request, index) => (
              <tr key={request.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 text-[14px] text-gray-900">{request.id}</td>
                <td className="px-5 py-4 text-[14px] text-gray-900 max-w-md truncate">
                  {request.message}
                </td>
                <td className="px-5 py-4 text-[14px] text-gray-900">{request.email}</td>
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

