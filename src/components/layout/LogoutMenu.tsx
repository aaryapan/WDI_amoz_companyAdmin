import React from 'react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { LogOut, User } from 'lucide-react';

interface LogoutMenuProps {
  trigger: React.ReactNode;
  onViewProfile: () => void;
  onLogout: () => void;
}

/**
 * LogoutMenu Component
 * Dropdown menu with View Profile and Logout options
 * Follows WDI Coding Standards
 */
export const LogoutMenu: React.FC<LogoutMenuProps> = ({
  trigger,
  onViewProfile,
  onLogout,
}) => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        {trigger}
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[165px] bg-white border border-[#e9e9e9] rounded-[10px] p-5 shadow-lg z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
          sideOffset={5}
          align="end"
        >
          <DropdownMenu.Item
            className="flex items-center gap-2 px-0 py-2 cursor-pointer outline-none select-none text-[#1f384c] hover:text-primary focus:text-primary transition-colors group"
            onSelect={onViewProfile}
          >
            <User className="h-6 w-6 text-primary" />
            <span className="text-[16px] font-normal tracking-[0.5px]">
              View Profile
            </span>
          </DropdownMenu.Item>

          <DropdownMenu.Item
            className="flex items-center gap-2 px-0 py-2 cursor-pointer outline-none select-none text-[#1f384c] hover:text-primary focus:text-primary transition-colors group"
            onSelect={onLogout}
          >
            <LogOut className="h-6 w-6 text-primary" />
            <span className="text-[16px] font-normal tracking-[0.5px]">
              Log Out
            </span>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

