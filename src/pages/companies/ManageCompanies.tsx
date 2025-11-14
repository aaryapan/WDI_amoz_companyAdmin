import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';
import {
  Droplets,
  Zap,
  Wrench,
  Car,
  Users,
  GraduationCap,
  Flame,
} from 'lucide-react';
import { ServiceType } from '@/types/company.types';

interface ServiceCard {
  id: ServiceType;
  title: string;
  icon: React.ReactNode;
  route: string;
}

const SERVICES: ServiceCard[] = [
  {
    id: 'cleaning',
    title: 'Cleaning',
    icon: <Droplets className="w-12 h-12 text-primary" />,
    route: '/manage-companies/cleaning',
  },
  {
    id: 'electrical',
    title: 'Electrical',
    icon: <Zap className="w-12 h-12 text-primary" />,
    route: '/manage-companies/electrical',
  },
  {
    id: 'plumbing',
    title: 'Plumbing',
    icon: <Wrench className="w-12 h-12 text-primary" />,
    route: '/manage-companies/plumbing',
  },
  {
    id: 'rent-a-vehicle',
    title: 'Rent a Vehicle',
    icon: <Car className="w-12 h-12 text-primary" />,
    route: '/manage-companies/rent-a-vehicle',
  },
  {
    id: 'turf-booking',
    title: 'Turf Booking',
    icon: <Users className="w-12 h-12 text-primary" />,
    route: '/manage-companies/turf-booking',
  },
  {
    id: 'personal-driving-instructor',
    title: 'Personal Driving Instructor',
    icon: <GraduationCap className="w-12 h-12 text-primary" />,
    route: '/manage-companies/personal-driving-instructor',
  },
  {
    id: 'gas-cylinder-booking',
    title: 'Gas Cylinder Booking',
    icon: <Flame className="w-12 h-12 text-primary" />,
    route: '/manage-companies/gas-cylinder-booking',
  },
];

export default function ManageCompanies() {
  const navigate = useNavigate();

  const handleServiceClick = (route: string) => {
    navigate(route);
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <span>Select service</span>
        <span>/</span>
        <span className="text-gray-900 font-medium">Manage Companies</span>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Select Service</h1>
        <button
          onClick={() => navigate('/manage-customers')}
          className="text-sm text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Service Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <button
            key={service.id}
            onClick={() => handleServiceClick(service.route)}
            className="bg-cyan-50 border-2 border-primary rounded-xl p-8 hover:bg-cyan-100 transition-all hover:shadow-md group"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="transform group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {service.title}
              </h3>
            </div>
          </button>
        ))}
      </div>
    </DashboardLayout>
  );
}

