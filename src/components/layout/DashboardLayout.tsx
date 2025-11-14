import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface DashboardLayoutProps {
  children: React.ReactNode;
  onNotificationClick: () => void;
  onViewProfile: () => void;
  onLogout: () => void;
  hasUnreadNotifications?: boolean;
}

/**
 * DashboardLayout Component
 * Main layout wrapper for dashboard pages
 * Follows WDI Coding Standards
 */
export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  onNotificationClick,
  onViewProfile,
  onLogout,
  hasUnreadNotifications = false,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="ml-[240px]">
        {/* Header */}
        <Header
          onNotificationClick={onNotificationClick}
          onViewProfile={onViewProfile}
          onLogout={onLogout}
          hasUnreadNotifications={hasUnreadNotifications}
        />

        {/* Page Content */}
        <main className="pt-[84px] min-h-screen">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

