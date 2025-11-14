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

const SERVICES: ServiceCard[] = [
  { id: 'cleaning', name: 'Cleaning', icon: <Sparkles className="w-16 h-16" />, route: '/feedback/cleaning' },
  { id: 'electrical', name: 'Electrical', icon: <Zap className="w-16 h-16" />, route: '/feedback/electrical' },
  { id: 'plumbing', name: 'Plumbing', icon: <Wrench className="w-16 h-16" />, route: '/feedback/plumbing' },
  { id: 'rent-a-vehicle', name: 'Rent a Vehicle', icon: <Car className="w-16 h-16" />, route: '/feedback/rent-a-vehicle' },
  { id: 'turf-booking', name: 'Turf Booking', icon: <Home className="w-16 h-16" />, route: '/feedback/turf-booking' },
  { id: 'personal-driving', name: 'Personal Driving Instructor', icon: <UserCircle className="w-16 h-16" />, route: '/feedback/personal-driving' },
  { id: 'gas-cylinder', name: 'Gas Cylinder Booking', icon: <Cylinder className="w-16 h-16" />, route: '/feedback/gas-cylinder' },
  { id: 'electrical-2', name: 'Electrical', icon: <Zap className="w-16 h-16" />, route: '/feedback/electrical' },
  { id: 'plumbing-2', name: 'Plumbing', icon: <Wrench className="w-16 h-16" />, route: '/feedback/plumbing' },
];

/**
 * SelectService Component
 * Service selection page for feedback management
 * Follows WDI Coding Standards
 */
export default function SelectService() {
  const navigate = useNavigate();

  const handleSelectService = (service: ServiceCard) => {
    navigate(service.route);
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
        <span className="text-gray-600">Select service</span>
        <span className="text-gray-400">/</span>
        <span className="text-primary">Manage Feedback</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-[24px] font-semibold text-gray-900">Select Service</h1>
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <button
            key={service.id}
            onClick={() => handleSelectService(service)}
            className="group p-8 bg-white border-2 border-primary rounded-lg hover:shadow-lg transition-all"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="text-primary">
                {service.icon}
              </div>
              <h3 className="text-[18px] font-semibold text-gray-900 group-hover:text-primary transition-colors text-center">
                {service.name}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </DashboardLayout>
  );
}

