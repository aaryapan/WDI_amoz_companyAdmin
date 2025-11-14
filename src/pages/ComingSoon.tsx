import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DashboardLayout } from '@/components/layout';
import { Button } from '@/components/ui';
import { ROUTES } from '@/Routes/routes';

interface ComingSoonProps {
  pageName: string;
}

/**
 * ComingSoon Component
 * Placeholder page for features under development
 * Follows WDI Coding Standards
 */
export const ComingSoon: React.FC<ComingSoonProps> = ({ pageName }) => {
  const navigate = useNavigate();

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-center max-w-md">
          <h1 className="text-[48px] font-bold text-primary mb-4">Coming Soon</h1>
          <p className="text-[24px] font-semibold text-gray-700 mb-2">{pageName}</p>
          <p className="text-[16px] text-gray-500 mb-8">
            This feature is currently under development and will be available soon.
          </p>
          <Button onClick={() => navigate(ROUTES.DASHBOARD)} className="inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

// Export individual page components
// Customers page is now fully implemented - see pages/customers/ManageCustomers.tsx
// Products page is now fully implemented - see pages/products/ManageProducts.tsx
export const ServicesPage = () => <ComingSoon pageName="Manage Service" />;
export const BookingsPage = () => <ComingSoon pageName="Manage Booking" />;
export const SubadminPage = () => <ComingSoon pageName="Manage Subadmin" />;
export const FeedbackPage = () => <ComingSoon pageName="Manage Feedback" />;
export const ContactPage = () => <ComingSoon pageName="Manage Contact Us" />;
export const ComplaintsPage = () => <ComingSoon pageName="Manage Complaints" />;
export const CMSPage = () => <ComingSoon pageName="CMS" />;
export const PaymentsPage = () => <ComingSoon pageName="Manage Payments" />;
export const MasterPage = () => <ComingSoon pageName="Master Module" />;
export const SettingsPage = () => <ComingSoon pageName="Settings" />;

// Default export for compatibility
export default ComingSoon;
