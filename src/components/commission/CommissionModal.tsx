import React, { useState, useEffect } from 'react';
import { Modal, Select } from '@/components/ui';
import { Commission, CommissionFormData } from '@/types/commission.types';
import { X } from 'lucide-react';

interface CommissionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: CommissionFormData) => void;
  commission: Commission | null;
  mode: 'add' | 'edit';
}

// Demo options for dropdowns
const COMPANY_OPTIONS = [
  { value: 'pro-cleaner', label: 'Pro Cleaner' },
  { value: 'clean-masters', label: 'Clean Masters' },
  { value: 'sparkle-co', label: 'Sparkle Co' },
];

const SERVICE_OPTIONS = [
  { value: 'cleaning', label: 'Cleaning' },
  { value: 'electrical', label: 'Electrical' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'turf-booking', label: 'Turf Booking' },
];

export const CommissionModal: React.FC<CommissionModalProps> = ({
  open,
  onOpenChange,
  onSave,
  commission,
  mode,
}) => {
  const [formData, setFormData] = useState<CommissionFormData>({
    companyName: '',
    fiveStarCommissionAmount: '',
    serviceName: '',
    commissionPercentage: '',
  });

  useEffect(() => {
    if (open && commission && mode === 'edit') {
      setFormData({
        companyName: commission.companyName,
        fiveStarCommissionAmount: commission.fiveStarCommissionAmount,
        serviceName: commission.serviceName,
        commissionPercentage: commission.commissionPercentage,
      });
    } else if (open && mode === 'add') {
      setFormData({
        companyName: '',
        fiveStarCommissionAmount: '',
        serviceName: '',
        commissionPercentage: '',
      });
    }
  }, [open, commission, mode]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      formData.companyName.trim() &&
      formData.fiveStarCommissionAmount.trim() &&
      formData.serviceName.trim() &&
      formData.commissionPercentage.trim()
    ) {
      onSave(formData);
      handleClose();
    }
  };

  const handleClose = () => {
    setFormData({
      companyName: '',
      fiveStarCommissionAmount: '',
      serviceName: '',
      commissionPercentage: '',
    });
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="">
      <div className="p-6">
        {/* Header with close button */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {mode === 'add' ? 'Add Commission' : 'Edit Commission'}
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Company Name */}
          <div>
            <label
              htmlFor="companyName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Company Name
            </label>
            {mode === 'edit' ? (
              <Select
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                options={COMPANY_OPTIONS}
                placeholder="Select company"
                className="w-full"
              />
            ) : (
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter company name"
                required
              />
            )}
          </div>

          {/* 5 Star Commission Amount */}
          <div>
            <label
              htmlFor="fiveStarCommissionAmount"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              5 Star Commission Amount
            </label>
            <input
              type="text"
              id="fiveStarCommissionAmount"
              name="fiveStarCommissionAmount"
              value={formData.fiveStarCommissionAmount}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter amount"
              required
            />
          </div>

          {/* Service Name */}
          <div>
            <label
              htmlFor="serviceName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Service Name
            </label>
            {mode === 'edit' ? (
              <Select
                name="serviceName"
                value={formData.serviceName}
                onChange={handleChange}
                options={SERVICE_OPTIONS}
                placeholder="Select service"
                className="w-full"
              />
            ) : (
              <input
                type="text"
                id="serviceName"
                name="serviceName"
                value={formData.serviceName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter service name"
                required
              />
            )}
          </div>

          {/* Commission Percentage */}
          <div>
            <label
              htmlFor="commissionPercentage"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Commission Percentage
            </label>
            <input
              type="text"
              id="commissionPercentage"
              name="commissionPercentage"
              value={formData.commissionPercentage}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter percentage"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
            >
              {mode === 'add' ? 'Add' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

