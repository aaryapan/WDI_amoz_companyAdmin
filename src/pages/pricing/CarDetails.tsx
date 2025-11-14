import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { DisapprovalModal } from '@/components/companies';
import { ROUTES } from '@/Routes/routes';
import { FileText, ExternalLink } from 'lucide-react';
import { VehicleDetails } from '@/types/pricing.types';

// Demo data
const DEMO_CAR: VehicleDetails = {
  id: 'car-1',
  brandName: 'Swift VXI',
  variant: 'VAR-SWFT-VXI',
  year: 2017,
  vehicleId: 'SWFT-VXI',
  carType: 'Hatchback',
  approvalStatus: 'approved',
  carImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=400&fit=crop',
  transmissionType: 'Manual (MT)',
  fuelType: 'Petrol',
  seatingCapacity: 5,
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

export default function CarDetails() {
  const navigate = useNavigate();
  const { carId } = useParams<{ carId: string }>();
  const [showDisapprovalModal, setShowDisapprovalModal] = useState(false);

  const handleApprove = () => {
    console.log('Car pricing approved');
  };

  const handleDisapprove = (reason: string) => {
    console.log('Car pricing disapproved:', reason);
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
        <button className="pb-3 px-1 text-[15px] font-medium text-primary transition-colors relative">
          Car
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        </button>
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/rent-a-vehicle')}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Yacht
        </button>
        <button
          onClick={() => navigate('/manage-companies/pricing-approvals/rent-a-vehicle')}
          className="pb-3 px-1 text-[15px] font-medium text-gray-600 hover:text-gray-900 transition-colors"
        >
          Jet Ski
        </button>
      </div>

      {/* Car Details */}
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold text-gray-900">Car Details</h1>

        {/* Car Image */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Car Image</h2>
          <div className="w-full h-[300px] rounded-lg overflow-hidden">
            <img
              src={DEMO_CAR.carImage}
              alt={DEMO_CAR.brandName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Car Information */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Brand Name</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.brandName}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Variant</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.variant}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Year</p>
              <p className="text-[15px] text-gray-900 font-medium">{DEMO_CAR.year}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Vehicle ID</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.vehicleId}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Car Type</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.carType}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Transmission Type</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.transmissionType}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Fuel Type</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.fuelType}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Seating Capacity</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.seatingCapacity}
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
                {DEMO_CAR.registrationCard.name}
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
                {DEMO_CAR.rentalPackages.hourly.map((pkg, index) => (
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
                {DEMO_CAR.rentalPackages.overnight.map((pkg, index) => (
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
          <p className="text-[15px] text-gray-900">{DEMO_CAR.pickupLocation}</p>
        </div>

        {/* Availability */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Availability</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Working Days</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.availability.workingDays}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Working Hours</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.availability.workingHours}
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
                {DEMO_CAR.approvedBy}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Approved On</p>
              <p className="text-[15px] text-gray-900 font-medium">
                {DEMO_CAR.approvedOn}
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

