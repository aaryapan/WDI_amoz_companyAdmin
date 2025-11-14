import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Button, Input } from '@/components/ui';
import { SupplierFormData } from '@/types/supplier.types';
import { useApp } from '@/contexts/AppContext';
import { ROUTES } from '@/Routes/routes';

/**
 * AddSupplier Page
 * Form for adding new supplier
 * Follows WDI Coding Standards
 */
export default function AddSupplier() {
  const navigate = useNavigate();
  const { showNotification } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<SupplierFormData>({
    supplierName: '',
    emailAddress: '',
    phoneNumber: '',
    location: '',
    alternatePhone: '',
  });

  const handleChange = (field: keyof SupplierFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.supplierName.trim()) {
      showNotification('error', 'Supplier name is required');
      return;
    }
    if (!formData.emailAddress.trim()) {
      showNotification('error', 'Email address is required');
      return;
    }
    if (!formData.phoneNumber.trim()) {
      showNotification('error', 'Phone number is required');
      return;
    }
    if (!formData.location.trim()) {
      showNotification('error', 'Location is required');
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showNotification('success', 'Supplier added successfully!');
      navigate('/products/suppliers');
    } catch (error) {
      showNotification('error', 'Failed to add supplier. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/products/suppliers');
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
        <span className="text-gray-600">Product & discount management</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Discount Module</span>
      </div>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Add Supplier</h1>
      </div>

      {/* Form */}
      <div className="max-w-4xl">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="space-y-6">
            {/* Supplier Name & Email Address */}
            <div className="grid grid-cols-2 gap-6">
              <Input
                label="Supplier Name"
                value={formData.supplierName}
                onChange={(e) => handleChange('supplierName', e.target.value)}
                placeholder="Enter supplier name"
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.emailAddress}
                onChange={(e) => handleChange('emailAddress', e.target.value)}
                placeholder="Enter email address"
              />
            </div>

            {/* Phone Number & Location */}
            <div className="grid grid-cols-2 gap-6">
              <Input
                label="Phone Number"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleChange('phoneNumber', e.target.value)}
                placeholder="Enter phone number"
              />
              <Input
                label="Location"
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="Enter location"
              />
            </div>

            {/* Alternate Phone Number (Full Width) */}
            <Input
              label="Phone Number"
              type="tel"
              value={formData.alternatePhone}
              onChange={(e) => handleChange('alternatePhone', e.target.value)}
              placeholder="Enter alternate phone number"
            />

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
                className="bg-[#e6e6e6] text-[#727272] hover:bg-[#d6d6d6] px-8"
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isSubmitting} className="px-8">
                Add Supplier
              </Button>
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}

