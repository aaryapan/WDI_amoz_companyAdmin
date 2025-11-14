import React, { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { DisapprovalModal } from '@/components/companies';
import { Select } from '@/components/ui';
import { ROUTES } from '@/Routes/routes';
import {
  MapPin,
  FileText,
  ExternalLink,
  Search,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { RentalCompanyDetails, Vehicle } from '@/types/vehicle.types';

// Demo data
const DEMO_RENTAL_COMPANY: RentalCompanyDetails = {
  id: 'rental-1',
  companyName: 'Premium Rentals LLC',
  phoneNumber: '+968 65433221',
  emailAddress: 'premiumrentals@gmail.com',
  numberOfVehicles: 25,
  accountNumber: '76756545',
  approvalStatus: 'approved',
  operatingLocations: [
    'Muscat International Airport',
    'Muscat City Center',
    'Salalah Region',
  ],
  bankDocuments: [{ id: '1', name: 'Bank passbook.pdf', size: '200 KB' }],
  certificates: [
    { id: '1', name: 'Business License Certificate', size: '200 KB' },
    { id: '2', name: 'Vehicle Fleet Registration', size: '200 KB' },
  ],
  workingDays: 'Mon, Tue, Wed, Thu, Fri, Sat, Sun',
  workingHours: '24/7',
  vehicles: Array.from({ length: 25 }, (_, i) => ({
    id: `vehicle-${i + 1}`,
    make: ['Toyota', 'Honda', 'Nissan', 'BMW', 'Mercedes'][i % 5],
    model: ['Camry', 'Accord', 'Altima', 'X5', 'C-Class'][i % 5],
    year: 2020 + (i % 4),
    transmissionType: i % 2 === 0 ? ('Automatic' as const) : ('Manual' as const),
    fuelType: ['Petrol', 'Diesel', 'Electric', 'Hybrid'][i % 4] as any,
    seatingCapacity: [4, 5, 7][i % 3],
    color: ['White', 'Black', 'Silver', 'Blue', 'Red'][i % 5],
    registrationNumber: `OM-${1000 + i}`,
    pricePerDay: 40 + (i % 5) * 10,
    isAvailable: i % 3 !== 0,
  })),
};

type TabType = 'company' | 'vehicles';

export default function RentAVehicleDetails() {
  const navigate = useNavigate();
  const { companyId } = useParams<{ companyId: string }>();
  const [activeTab, setActiveTab] = useState<TabType>('company');
  const [showDisapprovalModal, setShowDisapprovalModal] = useState(false);

  // Vehicle table states
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('make');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter and sort vehicles
  const filteredVehicles = useMemo(() => {
    return DEMO_RENTAL_COMPANY.vehicles.filter(
      (vehicle) =>
        vehicle.make.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredVehicles.length / parseInt(itemsPerPage));
  const paginatedVehicles = filteredVehicles.slice(
    (currentPage - 1) * parseInt(itemsPerPage),
    currentPage * parseInt(itemsPerPage)
  );

  const handleApprove = () => {
    console.log('Rental company approved');
    // In a real app, call API to approve
  };

  const handleDisapprove = (reason: string) => {
    console.log('Rental company disapproved:', reason);
    // In a real app, call API to disapprove
  };

  const handleToggleVehicleAvailability = (vehicleId: string) => {
    console.log('Toggle vehicle availability:', vehicleId);
    // In a real app, call API to toggle availability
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
        <span
          className="hover:text-primary cursor-pointer"
          onClick={() => navigate('/manage-companies')}
        >
          Rent a Vehicle
        </span>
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
          onClick={() => setActiveTab('company')}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'company'
              ? 'text-primary'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Company Details
          {activeTab === 'company' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('vehicles')}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'vehicles'
              ? 'text-primary'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Vehicle Fleet
          {activeTab === 'vehicles' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      </div>

      {/* Company Details Tab */}
      {activeTab === 'company' && (
        <div className="space-y-6">
          {/* Company Name */}
          <h1 className="text-2xl font-semibold text-gray-900">
            {DEMO_RENTAL_COMPANY.companyName}
          </h1>

          {/* Basic Info Grid */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Company Name</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_RENTAL_COMPANY.companyName}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_RENTAL_COMPANY.phoneNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email ID</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_RENTAL_COMPANY.emailAddress}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Account No</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_RENTAL_COMPANY.accountNumber}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Number Of Vehicles</p>
                <p className="text-[15px] text-gray-900 font-medium">
                  {DEMO_RENTAL_COMPANY.numberOfVehicles}
                </p>
              </div>
            </div>
          </div>

          {/* Operating Locations */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Operating Locations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DEMO_RENTAL_COMPANY.operatingLocations.map((location, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4"
                >
                  <div className="bg-white p-2 rounded-lg">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-[14px] text-gray-900">{location}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bank Documents */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Proof of Bank Account Documents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DEMO_RENTAL_COMPANY.bankDocuments.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4"
                >
                  <div className="bg-white p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] text-gray-900 font-medium">
                      {doc.name}
                    </p>
                    <p className="text-[12px] text-gray-600">{doc.size}</p>
                  </div>
                  <button className="p-2 hover:bg-white rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Certificates
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DEMO_RENTAL_COMPANY.certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-center gap-3 bg-cyan-50 rounded-lg p-4"
                >
                  <div className="bg-white p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] text-gray-900 font-medium">
                      {cert.name}
                    </p>
                    <p className="text-[12px] text-gray-600">{cert.size}</p>
                  </div>
                  <button className="p-2 hover:bg-white rounded-lg transition-colors">
                    <ExternalLink className="w-4 h-4 text-primary" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Working Hours */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Working Hours
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Working Days</p>
                <p className="text-[15px] text-gray-900">
                  {DEMO_RENTAL_COMPANY.workingDays}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Working Hours</p>
                <p className="text-[15px] text-gray-900">
                  {DEMO_RENTAL_COMPANY.workingHours}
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
      )}

      {/* Vehicle Fleet Tab */}
      {activeTab === 'vehicles' && (
        <div className="space-y-6">
          {/* Controls */}
          <div className="flex items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-4">
              {/* Sort */}
              <Select
                value={sortBy}
                onValueChange={setSortBy}
                options={[
                  { value: 'make', label: 'Sort by Make' },
                  { value: 'model', label: 'Sort by Model' },
                  { value: 'price', label: 'Sort by Price' },
                ]}
                placeholder="Sort"
              />

              {/* Items per page */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Show</span>
                <Select
                  value={itemsPerPage}
                  onValueChange={setItemsPerPage}
                  options={[
                    { value: '10', label: '10' },
                    { value: '25', label: '25' },
                    { value: '50', label: '50' },
                  ]}
                />
                <span className="text-sm text-gray-600">entries</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      SR No.
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Make & Model
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Year
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Transmission
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Fuel Type
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Seating
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Registration No
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Price/Day
                    </th>
                    <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {paginatedVehicles.map((vehicle, index) => (
                    <tr key={vehicle.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                        {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        {vehicle.make} {vehicle.model}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        {vehicle.year}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        {vehicle.transmissionType}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        {vehicle.fuelType}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        {vehicle.seatingCapacity}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        {vehicle.registrationNumber}
                      </td>
                      <td className="px-6 py-5 text-[14px] text-gray-900">
                        ${vehicle.pricePerDay}
                      </td>
                      <td className="px-6 py-5">
                        <button
                          onClick={() => handleToggleVehicleAvailability(vehicle.id)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                            vehicle.isAvailable ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                          title={
                            vehicle.isAvailable
                              ? 'Available - Click to mark unavailable'
                              : 'Unavailable - Click to mark available'
                          }
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              vehicle.isAvailable ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-[14px] font-medium transition-colors ${
                        currentPage === pageNum
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                {totalPages > 5 && currentPage < totalPages - 2 && (
                  <>
                    <span className="text-gray-500">...</span>
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className="w-8 h-8 rounded-lg text-[14px] font-medium text-gray-700 hover:bg-gray-100"
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Disapproval Modal */}
      <DisapprovalModal
        open={showDisapprovalModal}
        onOpenChange={setShowDisapprovalModal}
        onSubmit={handleDisapprove}
      />
    </DashboardLayout>
  );
}

