import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Wrench,
  Tag,
  Calendar,
  UserCog,
  MessageSquare,
  Mail,
  AlertCircle,
  FileText,
  CreditCard,
  Settings,
  ChevronDown,
  ChevronRight,
  Building2,
} from 'lucide-react';
import { ROUTES } from '@/Routes/routes';

interface SubMenuItem {
  id: string;
  label: string;
  path: string;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  subMenu?: SubMenuItem[];
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
    path: ROUTES.DASHBOARD,
  },
  {
    id: 'manage-customers',
    label: 'Manage Customers',
    icon: <Users className="w-5 h-5" />,
    path: ROUTES.CUSTOMERS,
  },
  {
    id: 'manage-service',
    label: 'Manage Service',
    icon: <Wrench className="w-5 h-5" />,
    path: ROUTES.SERVICES,
  },
  {
    id: 'product-discount',
    label: 'Product & Discount',
    icon: <Tag className="w-5 h-5" />,
    path: ROUTES.PRODUCTS,
    subMenu: [
      { id: 'manage-product', label: 'Manage Product', path: ROUTES.PRODUCTS },
      { id: 'manage-category', label: 'Manage Product Category', path: '/products/categories' },
      { id: 'manage-brands', label: 'Manage Brands', path: '/products/brands' },
      { id: 'discount-module', label: 'Discount Module', path: '/products/discounts' },
      { id: 'supplier-module', label: 'Supplier Module', path: '/products/suppliers' },
    ],
  },
  {
    id: 'manage-booking',
    label: 'Manage Booking',
    icon: <Calendar className="w-5 h-5" />,
    path: ROUTES.BOOKINGS,
    subMenu: [
      { id: 'cleaning-service-bookings', label: 'Cleaning Service Bookings', path: ROUTES.BOOKINGS },
      { id: 'product-bookings', label: 'Product Bookings', path: '/bookings/products' },
      { id: 'message-centre', label: 'Message Centre', path: '/bookings/messages' },
    ],
  },
  {
    id: 'manage-subadmin',
    label: 'Manage Subadmin',
    icon: <UserCog className="w-5 h-5" />,
    path: ROUTES.SUBADMIN,
  },
  {
    id: 'manage-feedback',
    label: 'Manage Feedback',
    icon: <MessageSquare className="w-5 h-5" />,
    path: ROUTES.FEEDBACK,
  },
  {
    id: 'manage-contact',
    label: 'Manage Contact Us',
    icon: <Mail className="w-5 h-5" />,
    path: ROUTES.CONTACT,
  },
  {
    id: 'manage-companies',
    label: 'Manage Companies',
    icon: <Building2 className="w-5 h-5" />,
    path: '/manage-companies',
    subMenu: [
      { id: 'select-service', label: 'Select Service', path: '/manage-companies' },
      { id: 'pricing-approvals', label: 'Manage Pricing Approvals', path: '/manage-companies/pricing-approvals' },
      { id: 'commission-management', label: 'Commission Management', path: '/manage-companies/commission-management' },
    ],
  },
  {
    id: 'manage-complaints',
    label: 'Manage Complaints',
    icon: <AlertCircle className="w-5 h-5" />,
    path: ROUTES.COMPLAINTS,
  },
  {
    id: 'cms',
    label: 'CMS',
    icon: <FileText className="w-5 h-5" />,
    path: ROUTES.CMS,
  },
  {
    id: 'manage-payments',
    label: 'Manage Payments',
    icon: <CreditCard className="w-5 h-5" />,
    path: '/manage-payments',
  },
  {
    id: 'master-module',
    label: 'Master Module',
    icon: <Settings className="w-5 h-5" />,
    path: ROUTES.MASTER,
  },
];

/**
 * Sidebar Component
 * Navigation sidebar for the dashboard with nested menus
 * Follows WDI Coding Standards
 */
export const Sidebar: React.FC = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState<string[]>(['product-discount', 'manage-booking', 'manage-companies']);

  const toggleMenu = (itemId: string) => {
    setOpenMenus((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  };

  const isPathActive = (path: string, subPaths?: SubMenuItem[]) => {
    if (location.pathname === path) return true;
    if (subPaths) {
      return subPaths.some((sub) => location.pathname.startsWith(sub.path));
    }
    return false;
  };

  return (
    <aside className="w-[240px] bg-white border-r border-gray-200 h-screen fixed left-0 top-0 flex flex-col z-50">
      {/* Logo */}
      <div className="h-[84px] flex items-center justify-center border-b border-gray-200 px-5">
        <h1 className="text-[24px] font-bold text-primary">AMOZ</h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-5">
        <ul className="space-y-1 px-5">
          {NAV_ITEMS.map((item) => {
            const hasSubMenu = item.subMenu && item.subMenu.length > 0;
            const isOpen = openMenus.includes(item.id);
            const isActive = isPathActive(item.path, item.subMenu);

            return (
              <li key={item.id}>
                {hasSubMenu ? (
                  <>
                    {/* Parent with submenu */}
                    <button
                      onClick={() => toggleMenu(item.id)}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors whitespace-nowrap w-full ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-primary-light hover:text-primary'
                      }`}
                    >
                      {item.icon}
                      <span className="flex-1 text-left">{item.label}</span>
                      {isOpen ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>

                    {/* Submenu */}
                    {isOpen && (
                      <ul className="mt-1 space-y-1 ml-4">
                        {item.subMenu?.map((subItem) => (
                          <li key={subItem.id}>
                            <NavLink
                              to={subItem.path}
                              className={({ isActive }) =>
                                `flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                                  isActive
                                    ? 'text-primary bg-primary-light'
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
                                }`
                              }
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />
                              {subItem.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-[14px] font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-primary-light hover:text-primary'
                      }`
                    }
                  >
                    {item.icon}
                    <span className="flex-1">{item.label}</span>
                  </NavLink>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

