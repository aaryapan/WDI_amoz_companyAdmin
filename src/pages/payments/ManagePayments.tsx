import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';
import {
  Wrench,
  Zap,
  Droplet,
  Car,
  MapPin,
  Users,
  Cylinder,
} from 'lucide-react';

interface ServiceCardProps {
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, icon, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-center p-8 bg-cyan-50 rounded-lg border-2 border-primary hover:bg-cyan-100 transition-all duration-200 ease-in-out transform hover:-translate-y-1 w-full h-48"
  >
    <div className="text-primary mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
  </button>
);

export default function ManagePayments() {
  const navigate = useNavigate();

  const handleServiceClick = (serviceType: string) => {
    navigate(`/manage-payments/${serviceType}`);
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Manage Payments</h1>
        <a href="/manage-customers" className="text-primary text-sm hover:underline">
          / Manage customers
        </a>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-medium text-gray-800">Select Service</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <ServiceCard
          title="Cleaning"
          icon={<Wrench className="w-16 h-16" />}
          onClick={() => handleServiceClick('cleaning')}
        />
        <ServiceCard
          title="Electrical"
          icon={<Zap className="w-16 h-16" />}
          onClick={() => handleServiceClick('electrical')}
        />
        <ServiceCard
          title="Plumbing"
          icon={<Droplet className="w-16 h-16" />}
          onClick={() => handleServiceClick('plumbing')}
        />
        <ServiceCard
          title="Rent a Vehicle"
          icon={<Car className="w-16 h-16" />}
          onClick={() => handleServiceClick('rent-a-vehicle')}
        />
        <ServiceCard
          title="Turf Booking"
          icon={<MapPin className="w-16 h-16" />}
          onClick={() => handleServiceClick('turf-booking')}
        />
        <ServiceCard
          title="Personal Driving Instructor"
          icon={<Users className="w-16 h-16" />}
          onClick={() => handleServiceClick('personal-driving-instructor')}
        />
        <ServiceCard
          title="Gas Cylinder Booking"
          icon={<Cylinder className="w-16 h-16" />}
          onClick={() => handleServiceClick('gas-cylinder-booking')}
        />
        <ServiceCard
          title="Electrical"
          icon={<Zap className="w-16 h-16" />}
          onClick={() => handleServiceClick('electrical')}
        />
        <ServiceCard
          title="Plumbing"
          icon={<Droplet className="w-16 h-16" />}
          onClick={() => handleServiceClick('plumbing')}
        />
      </div>
    </DashboardLayout>
  );
}

