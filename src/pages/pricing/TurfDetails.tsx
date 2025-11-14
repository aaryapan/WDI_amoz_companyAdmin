import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { DisapprovalModal } from '@/components/companies';
import { ROUTES } from '@/Routes/routes';
import { TurfDetails as TurfDetailsType } from '@/types/pricing.types';

// Demo data
const DEMO_TURF: TurfDetailsType = {
  id: 'turf-1',
  turfName: 'GreenZone Arena',
  turfImage: 'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&h=400&fit=crop',
  capacity: '10 players',
  size: '30 × 20',
  type: '5-a-side Artificial Grass',
  location: 'Sur, Ash Sharqiyah South',
  priceWeekdays: 'OMR 150',
  priceWeekends: 'OMR 200',
  approvalStatus: 'approved',
  approvedBy: 'Saif Al-Harthy',
  approvedOn: '12/04/2025',
};

export default function TurfDetails() {
  const navigate = useNavigate();
  const { turfId } = useParams<{ turfId: string }>();
  const [showDisapprovalModal, setShowDisapprovalModal] = useState(false);

  const handleApprove = () => {
    console.log('Turf pricing approved');
    // In a real app, call API to approve
  };

  const handleDisapprove = (reason: string) => {
    console.log('Turf pricing disapproved:', reason);
    // In a real app, call API to disapprove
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
        <span>Manage Pricing Approvals</span>
        <span>/</span>
        <span className="text-gray-900 font-medium">Manage Companies</span>
        <button
          onClick={() => navigate('/manage-service')}
          className="ml-auto text-sm text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-8 mb-6 border-b border-gray-200">
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/turf')}
          className="pb-3 px-1 text-[15px] font-medium text-primary transition-colors relative"
        >
          Turf Management
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        </button>
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/rent-a-vehicle')}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Rent a Vehicle
        </button>
      </div>

      {/* Turf Details */}
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-gray-900">Turf Details</h1>

        {/* Turf Image */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Turf Image</h2>
          <div className="w-full h-[300px] rounded-lg overflow-hidden">
            <img
              src={DEMO_TURF.turfImage}
              alt={DEMO_TURF.turfName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Turf Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Turf Name</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.turfName}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Capacity</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.capacity}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Size</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.size}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Type</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.type}
              </p>
            </div>
          </div>
        </div>

        {/* Pricing Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Price During Weekdays</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.priceWeekdays}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Price During Weekends</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.priceWeekends}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Approved By</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.approvedBy}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Approved On</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_TURF.approvedOn}
              </p>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Location</h2>
          <p className="text-[15px] text-gray-900">{DEMO_TURF.location}</p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={handleApprove}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Approve
          </button>
          <button
            onClick={() => setShowDisapprovalModal(true)}
            className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Disapprove
          </button>
        </div>
      </div>

      {/* Disapproval Modal */}
      <DisapprovalModal
        open={showDisapprovalModal}
        onOpenChange={setShowDisapprovalModal}
        onSubmit={handleDisapprove}
      />
    </DashboardLayout>
  );
}

