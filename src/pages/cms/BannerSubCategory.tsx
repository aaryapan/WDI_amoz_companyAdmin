import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';

const SUB_CATEGORIES = [
  'Home Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
  'Kitchen Cleaning',
];

/**
 * BannerSubCategory Component
 * Select sub-category for banner
 * Follows WDI Coding Standards
 */
export default function BannerSubCategory() {
  const navigate = useNavigate();
  const { type, category } = useParams<{ type: string; category: string }>();

  const handleSelectSubCategory = (subCategory: string) => {
    navigate(`/cms/banners/${type}/${category}/${subCategory.toLowerCase().replace(/\s+/g, '-')}`);
  };

  const displayCategory = category?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) || '';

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
            onClick={() => navigate('/cms/banners')}
            className={`pb-3 text-[16px] font-medium ${
              type === 'service' ? 'text-primary' : 'text-gray-600'
            }`}
          >
            Service
            {type === 'service' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
          </button>
          <button
            onClick={() => navigate('/cms/banners')}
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
        <h2 className="text-[24px] font-semibold text-gray-900">{displayCategory}</h2>
        <p className="text-[16px] text-gray-600 mt-1">Select Sub-Category</p>
      </div>

      {/* Sub-Categories Grid */}
      <div className="grid grid-cols-3 gap-6">
        {SUB_CATEGORIES.map((subCategory, index) => (
          <button
            key={index}
            onClick={() => handleSelectSubCategory(subCategory)}
            className="p-6 bg-white border-2 border-primary rounded-lg hover:shadow-lg transition-all text-center"
          >
            <h3 className="text-[18px] font-semibold text-gray-900">
              {subCategory}
            </h3>
          </button>
        ))}
      </div>
    </DashboardLayout>
  );
}

