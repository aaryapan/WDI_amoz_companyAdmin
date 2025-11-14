import React from 'react';
import { X, Download } from 'lucide-react';
import { PaymentDetails } from '@/types/payment.types';

interface PaymentDetailsPanelProps {
  payment: PaymentDetails | null;
  onClose: () => void;
}

export const PaymentDetailsPanel: React.FC<PaymentDetailsPanelProps> = ({
  payment,
  onClose,
}) => {
  if (!payment) return null;

  const getServiceStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-600 bg-green-50';
      case 'In Progress':
        return 'text-blue-600 bg-blue-50';
      case 'Booked':
        return 'text-yellow-600 bg-yellow-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Commission Received':
        return 'text-green-600 bg-green-50';
      case 'Received by Company':
        return 'text-blue-600 bg-blue-50';
      case 'Received by Staff':
        return 'text-yellow-600 bg-yellow-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto">
        <div className="p-6">
          {/* Close Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              title="Close"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Header */}
          <div className="mb-6">
            <h2 className="text-base font-semibold text-gray-900 mb-3">Booking ID</h2>
            <div className="flex items-center justify-between gap-4">
              <div className="px-6 py-3 bg-cyan-50 rounded-lg flex-1">
                <span className="text-gray-900 font-semibold text-lg">{payment.bookingId}</span>
              </div>
              <button
                onClick={() => {
                  console.log('Download invoice for', payment.bookingId);
                  alert('Invoice download functionality would be implemented here');
                }}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-primary text-primary rounded-lg text-[14px] font-medium hover:bg-primary-light transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                Download Invoice
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-0">
            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Customer Name</span>
              <span className="text-[15px] font-semibold text-gray-900">{payment.customerName}</span>
            </div>

            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Amount Charged</span>
              <span className="text-[15px] font-semibold text-gray-900">{payment.amountCharged}</span>
            </div>

            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Date Of Transaction</span>
              <span className="text-[15px] font-semibold text-gray-900">{payment.dateOfTransaction}</span>
            </div>

            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Company Name</span>
              <span className="text-[15px] font-semibold text-gray-900">{payment.companyName}</span>
            </div>

            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Payment Type</span>
              <span className="text-[15px] font-semibold text-gray-900">{payment.paymentType}</span>
            </div>

            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Service Status</span>
              <span
                className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getServiceStatusColor(
                  payment.serviceStatus
                )}`}
              >
                {payment.serviceStatus === 'Completed' ? 'Active' : payment.serviceStatus}
              </span>
            </div>

            <div className="flex justify-between items-center py-4">
              <span className="text-[15px] font-normal text-gray-700">Payment Status</span>
              <span
                className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusColor(
                  payment.paymentStatus
                )}`}
              >
                {payment.paymentStatus === 'Commission Received'
                  ? 'Received'
                  : payment.paymentStatus}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

