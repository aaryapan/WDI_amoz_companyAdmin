import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Wrench, Briefcase, DollarSign, Calendar, Download } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { ProfileSetupModal } from '@/components/profile/ProfileSetupModal';
import { ViewProfileModal } from '@/components/profile/ViewProfileModal';
import { NotificationPanel } from '@/components/notifications';
import { LogoutConfirmationModal } from '@/components/layout';
import { 
  StatCard, 
  RecentBookingsTable, 
  SupportRequestsTable,
  UserEngagementChart,
  CompletedServiceChart,
  ServicePieChart,
} from '@/components/dashboard';
import { useAuth } from '@/contexts/AuthContext';
import { ROUTES } from '@/Routes/routes';

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Modal states
  const [showProfileSetup, setShowProfileSetup] = useState(true); // Show on first login
  const [showViewProfile, setShowViewProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const [timeFilter, setTimeFilter] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [dateRange, setDateRange] = useState('12-04-2025');

  const handleSkipProfileSetup = () => {
    setShowProfileSetup(false);
  };

  const handleViewProfile = () => {
    setShowViewProfile(true);
  };

  const handleLogout = () => {
    setShowLogoutConfirm(true);
  };

  const handleConfirmLogout = () => {
    logout();
    navigate(ROUTES.LOGIN);
  };

  const handleNotificationClick = () => {
    setShowNotifications(true);
  };

  return (
    <>
      <DashboardLayout
        onNotificationClick={handleNotificationClick}
        onViewProfile={handleViewProfile}
        onLogout={handleLogout}
        hasUnreadNotifications={true}
      >
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[31px] font-semibold text-gray-900">Dashboard Overview</h1>
          
          {/* Filter Controls */}
          <div className="flex items-center gap-4">
            {/* Time Filter */}
            <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-1 py-1">
              {(['daily', 'weekly', 'monthly'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setTimeFilter(filter)}
                  className={`px-4 py-1.5 text-[14px] font-medium rounded capitalize transition-colors ${
                    timeFilter === filter
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Date Picker */}
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-[14px] font-medium text-gray-700 hover:bg-gray-50">
              <Calendar className="w-4 h-4" />
              {dateRange}
            </button>

            {/* Export Button */}
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value="24,566"
            trend={{ value: '8.2 %', isPositive: true }}
            icon={<Users className="w-5 h-5 text-blue-600" />}
            iconBgColor="bg-blue-100"
          />
          <StatCard
            title="Service Providers"
            value="1,566"
            trend={{ value: '4.2 %', isPositive: true }}
            icon={<Wrench className="w-5 h-5 text-green-600" />}
            iconBgColor="bg-green-100"
          />
          <StatCard
            title="Services Today"
            value="165"
            trend={{ value: '3.2 %', isPositive: false }}
            icon={<Briefcase className="w-5 h-5 text-purple-600" />}
            iconBgColor="bg-purple-100"
          />
          <StatCard
            title="Total Sales"
            value="OMR 24,566"
            trend={{ value: '8.2 %', isPositive: true }}
            icon={<DollarSign className="w-5 h-5 text-orange-600" />}
            iconBgColor="bg-orange-100"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ServicePieChart title="Completed Service" />
          <ServicePieChart title="Cancelled Service" />
          <ServicePieChart title="Rescheduled Service" />
        </div>

        {/* Line and Bar Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <UserEngagementChart />
          <CompletedServiceChart />
        </div>

        {/* Tables Section */}
        <div className="space-y-6">
          <RecentBookingsTable />
          <SupportRequestsTable />
        </div>
      </DashboardLayout>

      {/* Modals */}
      <ProfileSetupModal
        open={showProfileSetup}
        onOpenChange={setShowProfileSetup}
        onSkip={handleSkipProfileSetup}
      />

      <ViewProfileModal
        open={showViewProfile}
        onOpenChange={setShowViewProfile}
      />

      <NotificationPanel
        open={showNotifications}
        onOpenChange={setShowNotifications}
      />

      <LogoutConfirmationModal
        open={showLogoutConfirm}
        onOpenChange={setShowLogoutConfirm}
        onConfirm={handleConfirmLogout}
      />
    </>
  );
}

