import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ContentPage } from '@/types/cms.types';
import { ROUTES } from '@/Routes/routes';
import { Pencil } from 'lucide-react';

// Demo data
const DEMO_USER_AGREEMENT: ContentPage = {
  id: 'ua-1',
  type: 'user-agreement',
  title: '',
  description: '',
  lastUpdated: '15 Jan 2024',
  updatedBy: 'Admin',
};

/**
 * UserAgreementEdit Component
 * Edit User Agreement content
 * Follows WDI Coding Standards
 */
export default function UserAgreementEdit() {
  const navigate = useNavigate();
  const [title, setTitle] = useState(DEMO_USER_AGREEMENT.title);
  const [description, setDescription] = useState(DEMO_USER_AGREEMENT.description);

  const handleSave = () => {
    console.log('Saving user agreement:', { title, description });
    // In production: API call to save
    navigate('/cms/user-agreement');
  };

  const handleCancel = () => {
    navigate('/cms/user-agreement');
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
          User Agreement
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
          <h1 className="text-[24px] font-semibold text-gray-900">User Agreement</h1>
          <button
            className="flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg text-[14px] font-medium hover:bg-primary-light transition-colors"
          >
            <Pencil className="w-4 h-4" />
            Edit
          </button>
        </div>

        {/* Title Section */}
        <div className="mb-8">
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3">Title</h3>
          <textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Enter title here..."
          />
        </div>

        {/* Description Section */}
        <div className="mb-8">
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3">Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={10}
            className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Enter description here..."
          />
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

