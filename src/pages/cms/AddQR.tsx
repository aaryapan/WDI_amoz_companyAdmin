import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';

/**
 * AddQR Component
 * Add new QR code for downloads
 * Follows WDI Coding Standards
 */
export default function AddQR() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    vendorId: '154264587',
    emailId: '',
    location: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log('Saving QR:', formData);
    // In production: API call to generate and save QR
    navigate('/cms/qr-downloads');
  };

  const handleCancel = () => {
    navigate('/cms/qr-downloads');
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
        <button
          onClick={() => navigate('/cms/qr-downloads')}
          className="text-gray-600 hover:underline"
        >
          QR Downloads
        </button>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">CMS</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Page Content */}
      <div className="bg-white rounded-lg p-8 max-w-4xl">
        {/* Title */}
        <h1 className="text-[24px] font-semibold text-gray-900 mb-8">Add QR</h1>

        {/* QR Code Display */}
        <div className="mb-8 flex justify-center">
          <div className="w-48 h-48 bg-white border-2 border-gray-200 rounded-lg p-4">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Sample"
              alt="QR Code"
              className="w-full h-full"
            />
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-[14px] font-medium text-gray-900 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter full name"
            />
          </div>

          {/* Vendor Id */}
          <div>
            <label htmlFor="vendorId" className="block text-[14px] font-medium text-gray-900 mb-2">
              Vendor Id
            </label>
            <input
              type="text"
              id="vendorId"
              name="vendorId"
              value={formData.vendorId}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter vendor ID"
            />
          </div>

          {/* Email Id */}
          <div>
            <label htmlFor="emailId" className="block text-[14px] font-medium text-gray-900 mb-2">
              Email Id
            </label>
            <input
              type="email"
              id="emailId"
              name="emailId"
              value={formData.emailId}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter email"
            />
          </div>

          {/* Location */}
          <div>
            <label htmlFor="location" className="block text-[14px] font-medium text-gray-900 mb-2">
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter location"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={handleCancel}
            className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

