import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ServiceCategory } from '@/types/service.types';
import { ROUTES } from '@/Routes/routes';
import { Sparkles, Zap, Wrench, Car, Home, UserCircle, Cylinder } from 'lucide-react';

// Service categories with icons
const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'cleaning',
    type: 'cleaning',
    name: 'Cleaning',
    icon: <Sparkles className="w-24 h-24" />,
    route: '/services/cleaning',
  },
  {
    id: 'electrical',
    type: 'electrical',
    name: 'Electrical',
    icon: <Zap className="w-24 h-24" />,
    route: '/services/electrical',
  },
  {
    id: 'plumbing',
    type: 'plumbing',
    name: 'Plumbing',
    icon: <Wrench className="w-24 h-24" />,
    route: '/services/plumbing',
  },
  {
    id: 'rent-a-vehicle',
    type: 'rent-a-vehicle',
    name: 'Rent a Vehicle',
    icon: <Car className="w-24 h-24" />,
    route: '/services/rent-a-vehicle',
  },
  {
    id: 'turf-booking',
    type: 'turf-booking',
    name: 'Turf Booking',
    icon: <Home className="w-24 h-24" />,
    route: '/services/turf-booking',
  },
  {
    id: 'personal-driving-instructor',
    type: 'personal-driving-instructor',
    name: 'Personal Driving Instructor',
    icon: <UserCircle className="w-24 h-24" />,
    route: '/services/personal-driving-instructor',
  },
  {
    id: 'gas-cylinder-booking',
    type: 'gas-cylinder-booking',
    name: 'Gas Cylinder Booking',
    icon: <Cylinder className="w-24 h-24" />,
    route: '/services/gas-cylinder-booking',
  },
];

/**
 * ManageService Page
 * Main service selection with category cards
 * Follows WDI Coding Standards
 */
export default function ManageService() {
  const navigate = useNavigate();

  const handleSelectService = (category: ServiceCategory) => {
    navigate(category.route);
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
        <span className="text-gray-600">Admin</span>
        <span className="text-gray-400">/</span>
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Manage Customers
        </button>
      </div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-[24px] font-semibold text-gray-900">Manage Service</h1>
      </div>

      {/* Service Selection */}
      <div className="mb-6">
        <h2 className="text-[18px] font-medium text-gray-700 mb-6">Select Service</h2>

        {/* Service Grid */}
        <div className="grid grid-cols-3 gap-6">
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => handleSelectService(category)}
              className="group p-8 bg-white border-2 border-primary rounded-lg hover:shadow-lg transition-all"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="text-primary">
                  {category.icon}
                </div>
                <h3 className="text-[18px] font-semibold text-gray-900 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

