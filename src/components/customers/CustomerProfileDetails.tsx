import React from 'react';
import { FileText, ExternalLink } from 'lucide-react';
import { Customer } from '@/types/customer.types';

interface CustomerProfileDetailsProps {
  customer: Customer;
}

/**
 * CustomerProfileDetails Component
 * Displays customer's personal information, address, and documents
 * Follows WDI Coding Standards
 */
export const CustomerProfileDetails: React.FC<CustomerProfileDetailsProps> = ({
  customer,
}) => {
  return (
    <div className="space-y-8">
      {/* Personal Information */}
      <div>
        <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Personal Information</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Name</p>
            <p className="text-[16px] font-medium text-gray-900">{customer.name}</p>
          </div>
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Phone Number</p>
            <p className="text-[16px] font-medium text-gray-900">{customer.phone}</p>
          </div>
          <div>
            <p className="text-[14px] text-gray-600 mb-1">Email ID</p>
            <p className="text-[16px] font-medium text-gray-900">{customer.email}</p>
          </div>
        </div>
      </div>

      {/* Address */}
      {customer.address && (
        <div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Address</h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Address Line 1</p>
              <p className="text-[16px] font-medium text-gray-900">
                {customer.address.addressLine1}
              </p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">Area</p>
              <p className="text-[16px] font-medium text-gray-900">
                {customer.address.area}
              </p>
            </div>
            <div>
              <p className="text-[14px] text-gray-600 mb-1">City</p>
              <p className="text-[16px] font-medium text-gray-900">
                {customer.address.city}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Documents */}
      {customer.documents && customer.documents.length > 0 && (
        <div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Documents</h3>
          <div className="grid grid-cols-2 gap-4">
            {customer.documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center justify-between p-4 bg-primary-light/30 rounded-lg border border-gray-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-gray-900">{doc.name}</p>
                    <p className="text-[12px] text-gray-500">{doc.size} KB</p>
                  </div>
                </div>
                <button
                  onClick={() => window.open(doc.url, '_blank')}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

