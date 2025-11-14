import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';
import { Sparkles, Zap, Wrench, Car, Home, UserCircle, Cylinder } from 'lucide-react';

interface ServiceCard {
  id: string;
  name: string;
  icon: React.ReactNode;
  route: string;
}

const SERVICE_CATEGORIES: ServiceCard[] = [
  { id: 'cleaning', name: 'Cleaning', icon: <Sparkles className="w-16 h-16" />, route: '/cms/banners/service/cleaning' },
  { id: 'electrical', name: 'Electrical', icon: <Zap className="w-16 h-16" />, route: '/cms/banners/service/electrical' },
  { id: 'plumbing', name: 'Plumbing', icon: <Wrench className="w-16 h-16" />, route: '/cms/banners/service/plumbing' },
  { id: 'rent-a-vehicle', name: 'Rent a Vehicle', icon: <Car className="w-16 h-16" />, route: '/cms/banners/service/rent-a-vehicle' },
  { id: 'turf-booking', name: 'Turf Booking', icon: <Home className="w-16 h-16" />, route: '/cms/banners/service/turf-booking' },
  { id: 'personal-driving', name: 'Personal Driving Instructor', icon: <UserCircle className="w-16 h-16" />, route: '/cms/banners/service/personal-driving' },
  { id: 'gas-cylinder', name: 'Gas Cylinder Booking', icon: <Cylinder className="w-16 h-16" />, route: '/cms/banners/service/gas-cylinder' },
  { id: 'electrical-2', name: 'Electrical', icon: <Zap className="w-16 h-16" />, route: '/cms/banners/service/electrical' },
  { id: 'plumbing-2', name: 'Plumbing', icon: <Wrench className="w-16 h-16" />, route: '/cms/banners/service/plumbing' },
];

const PRODUCT_CATEGORIES: ServiceCard[] = [
  { id: 'cleaning', name: 'Cleaning', icon: <Sparkles className="w-16 h-16" />, route: '/cms/banners/product/cleaning' },
  { id: 'electrical', name: 'Electral', icon: <Zap className="w-16 h-16" />, route: '/cms/banners/product/electrical' },
  { id: 'plumbing', name: 'Plumbing', icon: <Wrench className="w-16 h-16" />, route: '/cms/banners/product/plumbing' },
  { id: 'rent-a-vehicle', name: 'Rent a Vehicle', icon: <Car className="w-16 h-16" />, route: '/cms/banners/product/rent-a-vehicle' },
  { id: 'turf-booking', name: 'Turf Booking', icon: <Home className="w-16 h-16" />, route: '/cms/banners/product/turf-booking' },
  { id: 'personal-driving', name: 'Personal Driving Instructor', icon: <UserCircle className="w-16 h-16" />, route: '/cms/banners/product/personal-driving' },
  { id: 'gas-cylinder', name: 'Gas Cylinder Booking', icon: <Cylinder className="w-16 h-16" />, route: '/cms/banners/product/gas-cylinder' },
  { id: 'electrical-2', name: 'Electral', icon: <Zap className="w-16 h-16" />, route: '/cms/banners/product/electrical' },
  { id: 'plumbing-2', name: 'Plumbing', icon: <Wrench className="w-16 h-16" />, route: '/cms/banners/product/plumbing' },
];

type TabType = 'service' | 'product';

/**
 * Banners Component
 * Main banners management page with Service/Product tabs
 * Follows WDI Coding Standards
 */
export default function Banners() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('service');

  const handleSelectCategory = (category: ServiceCard) => {
    navigate(category.route);
  };

  const categories = activeTab === 'service' ? SERVICE_CATEGORIES : PRODUCT_CATEGORIES;
  const title = activeTab === 'service' ? 'Select Service' : 'Select Category';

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
            onClick={() => setActiveTab('service')}
            className={`pb-3 text-[16px] font-medium transition-colors relative ${
              activeTab === 'service'
                ? 'text-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Service
            {activeTab === 'service' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('product')}
            className={`pb-3 text-[16px] font-medium transition-colors relative ${
              activeTab === 'product'
                ? 'text-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Product
            {activeTab === 'product' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Title */}
      <div className="mb-6">
        <h2 className="text-[18px] font-medium text-gray-700">{title}</h2>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-3 gap-6">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleSelectCategory(category)}
            className="group p-8 bg-white border-2 border-primary rounded-lg hover:shadow-lg transition-all"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="text-primary">
                {category.icon}
              </div>
              <h3 className="text-[18px] font-semibold text-gray-900 group-hover:text-primary transition-colors text-center">
                {category.name}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </DashboardLayout>
  );
}

