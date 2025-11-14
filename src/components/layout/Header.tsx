import React, { useState } from 'react';
import { Search, Bell } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { LogoutMenu } from './LogoutMenu';
import { useAuth } from '@/contexts/AuthContext';

interface HeaderProps {
  onNotificationClick: () => void;
  onViewProfile: () => void;
  onLogout: () => void;
  hasUnreadNotifications?: boolean;
}

/**
 * Header Component
 * Top header for the dashboard with search, notifications, and profile
 * Follows WDI Coding Standards
 */
export const Header: React.FC<HeaderProps> = ({
  onNotificationClick,
  onViewProfile,
  onLogout,
  hasUnreadNotifications = false,
}) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="h-[84px] bg-white border-b border-gray-200 fixed top-0 left-[240px] right-0 z-40">
      <div className="h-full flex items-center justify-between px-10">
        {/* Logo and Search */}
        <div className="flex items-center gap-6 flex-1">
          <h1 className="text-[24px] font-bold text-primary whitespace-nowrap">AMOZ</h1>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-[625px]">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-8 px-4 pr-10 bg-gray-50 border border-gray-200 rounded-lg text-[14px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-[12px] h-[12px] text-gray-400" />
          </div>
        </div>

        {/* Right Section: Profile & Notifications */}
        <div className="flex items-center gap-10">
          {/* Notification Bell */}
          <button
            onClick={onNotificationClick}
            className="relative p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Bell className="w-6 h-6 text-gray-700" />
            {hasUnreadNotifications && (
              <span className="absolute top-0 right-0 w-[6px] h-[6px] bg-accent rounded-full" />
            )}
          </button>

          {/* Profile Dropdown */}
          <LogoutMenu
            trigger={
              <button className="flex items-center gap-2 hover:bg-gray-100 rounded-lg px-2 py-1 transition-colors">
                <Avatar
                  src=""
                  alt={user?.name || 'User'}
                  fallback={user?.name?.charAt(0) || 'A'}
                  size="sm"
                />
                <span className="text-[14px] font-medium text-gray-800 max-w-[120px] truncate">
                  {user?.name || 'Amoz admin'}
                </span>
              </button>
            }
            onViewProfile={onViewProfile}
            onLogout={onLogout}
          />
        </div>
      </div>
    </header>
  );
};

