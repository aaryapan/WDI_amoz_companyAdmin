import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ContentPage } from '@/types/cms.types';
import { ROUTES } from '@/Routes/routes';
import { Pencil } from 'lucide-react';

// Demo data
const DEMO_CONTENT: ContentPage = {
  id: 'cp-1',
  type: 'cancellation-policy',
  title: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
  description: 'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
  lastUpdated: '15 Jan 2024',
  updatedBy: 'Admin',
};

/**
 * CancellationPolicy Component
 * View Cancellation Policy content with edit option
 * Follows WDI Coding Standards
 */
export default function CancellationPolicy() {
  const navigate = useNavigate();
  const [content] = useState(DEMO_CONTENT);

  const handleEdit = () => {
    navigate('/cms/cancellation-policy/edit');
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
          onClick={() => navigate('/cms')}
          className="text-gray-600 hover:underline"
        >
          Cancellation policy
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
      <div className="bg-white rounded-lg p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[24px] font-semibold text-gray-900">Cancellation Policy</h1>
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg text-[14px] font-medium hover:bg-primary-light transition-colors"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        </div>

        {/* Title Section */}
        <div className="mb-8">
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3">Title</h3>
          <p className="text-[14px] text-gray-700 leading-relaxed">
            {content.title}
          </p>
        </div>

        {/* Description Section */}
        <div className="mb-8">
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3">Description</h3>
          <p className="text-[14px] text-gray-700 leading-relaxed">
            {content.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={() => navigate('/cms')}
            className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleEdit}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

