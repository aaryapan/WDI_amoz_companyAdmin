import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';

/**
 * ContentPage Component
 * Placeholder for other CMS content pages (Privacy Policy, Terms, etc.)
 * Follows WDI Coding Standards
 */
export default function ContentPage() {
  const navigate = useNavigate();
  const { pageType } = useParams<{ pageType: string }>();

  const getPageTitle = () => {
    switch (pageType) {
      case 'privacy-policy':
        return 'Privacy Policy';
      case 'terms-condition':
        return 'Terms & Condition';
      case 'cancellation-policy':
        return 'Cancellation Policy';
      case 'banners':
        return 'Banners';
      case 'qr-downloads':
        return 'QR Downloads';
      default:
        return 'CMS Content';
    }
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <h1 className="text-[32px] font-semibold text-gray-900 mb-4">
            {getPageTitle()}
          </h1>
          <p className="text-[16px] text-gray-600 mb-8">
            This page is coming soon!
          </p>
          <button
            onClick={() => navigate('/cms')}
            className="px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Back to CMS
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

