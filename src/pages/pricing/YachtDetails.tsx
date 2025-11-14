import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { DisapprovalModal } from '@/components/companies';
import { ROUTES } from '@/Routes/routes';
import { FileText, ExternalLink } from 'lucide-react';
import { YachtDetails as YachtDetailsType } from '@/types/pricing.types';

// Demo data
const DEMO_YACHT: YachtDetailsType = {
  id: 'yacht-1',
  title: "Ocean's Majesty",
  year: 2022,
  vehicleId: 'XD_767',
  passengerCapacity: 10,
  approvalStatus: 'approved',
  yachtImage: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&h=400&fit=crop',
  registrationCard: {
    name: 'Registration.pdf',
    url: '#',
  },
  rentalPackages: {
    hourly: [
      { duration: '<6hrs', price: 'OMR 20/hr' },
      { duration: '6-12hrs', price: 'OMR 20/hr' },
      { duration: '12-24hrs', price: 'OMR 20/hr' },
    ],
    overnight: [
      { duration: '1-4 Days', price: 'OMR 20/hr' },
      { duration: '5-10 Days', price: 'OMR 20/hr' },
      { duration: '11-15 Days', price: 'OMR 20/hr' },
      { duration: '>15 Days', price: 'OMR 20/hr' },
    ],
  },
  pickupLocation: 'Barka, Al Batinah South',
  availability: {
    workingDays: 'Mon-Sat',
    workingHours: '8:00 am - 10:00 pm',
  },
  approvedBy: '-',
  approvedOn: '-',
};

export default function YachtDetails() {
  const navigate = useNavigate();
  const { yachtId } = useParams<{ yachtId: string }>();
  const [showDisapprovalModal, setShowDisapprovalModal] = useState(false);

  const handleApprove = () => {
    console.log('Yacht pricing approved');
  };

  const handleDisapprove = (reason: string) => {
    console.log('Yacht pricing disapproved:', reason);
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

      {/* Main Tabs */}
      <div className="flex items-center gap-8 mb-6 border-b border-gray-200">
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/turf')}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Turf Management
        </button>
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/rent-a-vehicle')}
          className="pb-3 px-1 text-[15px] font-medium text-primary transition-colors relative"
        >
          Rent a Vehicle
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        </button>
      </div>

      {/* Vehicle Type Tabs */}
      <div className="flex items-center gap-8 mb-6 border-b border-gray-200">
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/rent-a-vehicle')}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Car
        </button>
        <button className="pb-3 px-1 text-[15px] font-medium text-primary transition-colors relative">
          Yacht
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        </button>
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/rent-a-vehicle')}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Jet Ski
        </button>
      </div>

      {/* Yacht Details */}
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-gray-900">Yacht Details</h1>

        {/* Yacht Image */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Yacht Image</h2>
          <div className="w-full h-[300px] rounded-lg overflow-hidden">
            <img
              src={DEMO_YACHT.yachtImage}
              alt={DEMO_YACHT.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Yacht Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Title</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.title}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Year</p>
              <p className="text-[15px] text-gray-900 font-medium">{DEMO_YACHT.year}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Vehicle ID</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.vehicleId}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Passenger Capacity</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.passengerCapacity}
              </p>
            </div>
          </div>
        </div>

        {/* Registration Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Vehicle Registration Card
          </h2>
          <div className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4 max-w-md">
            <div className="bg-white p-2 rounded-lg">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-[14px] text-gray-900 font-medium">
                {DEMO_YACHT.registrationCard.name}
              </p>
            </div>
            <button className="p-2 hover:bg-white rounded-lg transition-colors">
              <ExternalLink className="w-4 h-4 text-primary" />
            </button>
          </div>
        </div>

        {/* Rental Packages */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Rental Packages
          </h2>
          
          <div className="space-y-6">
            {/* Hourly Prices */}
            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-3">
                Hourly Prices (&lt;24 hr)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {DEMO_YACHT.rentalPackages.hourly.map((pkg, index) => (
                  <div key={index}>
                    <p className="text-sm text-gray-600 mb-1">{pkg.duration}</p>
                    <p className="text-[15px] text-gray-900 font-medium">
                      {pkg.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overnight Prices */}
            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-3">
                Overnight Prices (&gt;24 hr)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {DEMO_YACHT.rentalPackages.overnight.map((pkg, index) => (
                  <div key={index}>
                    <p className="text-sm text-gray-600 mb-1">{pkg.duration}</p>
                    <p className="text-[15px] text-gray-900 font-medium">
                      {pkg.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Pickup Location */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Pickup Location
          </h2>
          <p className="text-[15px] text-gray-900">{DEMO_YACHT.pickupLocation}</p>
        </div>

        {/* Availability */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Availability</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Working Days</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.availability.workingDays}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Working Hours</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.availability.workingHours}
              </p>
            </div>
          </div>
        </div>

        {/* Approval */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Approval</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Approved By</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.approvedBy}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Approved On</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_YACHT.approvedOn}
              </p>
            </div>
          </div>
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

