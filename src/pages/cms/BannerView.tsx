import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';

/**
 * BannerView Component
 * View and manage banner image with Replace/Delete options
 * Follows WDI Coding Standards
 */
export default function BannerView() {
  const navigate = useNavigate();
  const { type, category, subCategory } = useParams<{ type: string; category: string; subCategory: string }>();
  const [bannerImage] = useState('https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=400');

  const displayCategory = category?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || '';
  const displaySubCategory = subCategory?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || '';

  const handleReplace = () => {
    navigate(`/cms/banners/${type}/${category}/${subCategory}/edit`);
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this banner?')) {
      console.log('Deleting banner');
      // In production: API call to delete
      navigate(`/cms/banners/${type}/${category}`);
    }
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
        <span className="text-gray-600">Banners</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/services')}
          className="text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex gap-8 border-b border-gray-200">
          <button
            className={`pb-3 text-[16px] font-medium ${
              type === 'service' ? 'text-primary' : 'text-gray-600'
            }`}
          >
            Service
            {type === 'service' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
          <button
            className={`pb-3 text-[16px] font-medium ${
              type === 'product' ? 'text-primary' : 'text-gray-600'
            }`}
          >
            Product
            {type === 'product' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="mb-6">
        <h2 className="text-[24px] font-semibold text-gray-900">
          {displaySubCategory} / {displayCategory}
        </h2>
      </div>

      {/* Banner Image */}
      <div className="w-full h-[400px] rounded-lg overflow-hidden mb-6">
        <img
          src={bannerImage}
          alt="Banner"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleReplace}
          className="flex items-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
        >
          <span className="text-[18px]">🔍</span>
          Replace
        </button>
        <button
          onClick={handleDelete}
          className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg text-[16px] font-medium hover:bg-red-700 transition-colors"
        >
          <span className="text-[18px]">🗑️</span>
          Delete
        </button>
      </div>
    </DashboardLayout>
  );
}

