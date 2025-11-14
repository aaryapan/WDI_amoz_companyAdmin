import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ROUTES } from '@/Routes/routes';
import { HelpCircle, FileText, XCircle, Shield, FileCheck, Image, QrCode } from 'lucide-react';

interface CMSCard {
  id: string;
  name: string;
  icon: React.ReactNode;
  route: string;
}

const CMS_SECTIONS: CMSCard[] = [
  { 
    id: 'faqs', 
    name: "FAQ's", 
    icon: <HelpCircle className="w-16 h-16" />, 
    route: '/cms/faqs' 
  },
  { 
    id: 'user-agreement', 
    name: 'User Agreement', 
    icon: <FileText className="w-16 h-16" />, 
    route: '/cms/user-agreement' 
  },
  { 
    id: 'cancellation-policy', 
    name: 'Cancellation Policy', 
    icon: <XCircle className="w-16 h-16" />, 
    route: '/cms/cancellation-policy' 
  },
  { 
    id: 'privacy-policy', 
    name: 'Privacy Policy', 
    icon: <Shield className="w-16 h-16" />, 
    route: '/cms/privacy-policy' 
  },
  { 
    id: 'terms-condition', 
    name: 'Terms & condition', 
    icon: <FileCheck className="w-16 h-16" />, 
    route: '/cms/terms-condition' 
  },
  { 
    id: 'banners', 
    name: 'Banners', 
    icon: <Image className="w-16 h-16" />, 
    route: '/cms/banners' 
  },
  { 
    id: 'qr-downloads', 
    name: 'QR Downloads', 
    icon: <QrCode className="w-16 h-16" />, 
    route: '/cms/qr-downloads' 
  },
];

/**
 * CMS Component
 * Main CMS selection page with cards for different content types
 * Follows WDI Coding Standards
 */
export default function CMS() {
  const navigate = useNavigate();

  const handleSelectSection = (section: CMSCard) => {
    navigate(section.route);
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[24px] font-semibold text-gray-900">CMS</h1>
        <div className="flex items-center gap-2 text-[14px]">
          <span className="text-gray-400">/</span>
          <button
            onClick={() => navigate('/customers')}
            className="text-primary hover:underline"
          >
            Manage customers
          </button>
        </div>
      </div>

      {/* Select Section */}
      <div className="mb-8">
        <h2 className="text-[18px] font-medium text-gray-700 mb-6">Select</h2>

        <div className="grid grid-cols-3 gap-6">
          {CMS_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => handleSelectSection(section)}
              className="group p-8 bg-white border-2 border-primary rounded-lg hover:shadow-lg transition-all"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="text-primary">
                  {section.icon}
                </div>
                <h3 className="text-[18px] font-semibold text-gray-900 group-hover:text-primary transition-colors text-center">
                  {section.name}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

