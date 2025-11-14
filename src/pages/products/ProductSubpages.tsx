import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';

interface ComingSoonProductPageProps {
  title: string;
}

const ComingSoonProductPage: React.FC<ComingSoonProductPageProps> = ({ title }) => {
  const navigate = useNavigate();

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-168px)] bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">{title}</h1>
        <p className="text-gray-600 text-lg">
          This page is under construction. Please check back soon!
        </p>
      </div>
    </DashboardLayout>
  );
};

// Export individual pages for lazy loading in App.tsx
// All product management submodules are now fully implemented

