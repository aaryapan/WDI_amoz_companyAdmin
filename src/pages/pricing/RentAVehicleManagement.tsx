import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Select } from '@/components/ui';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { VehiclePricing, YachtPricing, JetSkiPricing } from '@/types/pricing.types';

// Demo data
const DEMO_CARS: VehiclePricing[] = Array.from({ length: 50 }, (_, i) => ({
  id: `car-${i + 1}`,
  brandName: 'CarX',
  variant: 'VAR-SWFT-VXI',
  year: 2017,
  vehicleId: 'SWFT-VXI',
  carType: 'Swift VXI',
  approvalStatus: 'approved',
}));

const DEMO_YACHTS: YachtPricing[] = Array.from({ length: 50 }, (_, i) => ({
  id: `yacht-${i + 1}`,
  title: "Ocean's Majesty",
  year: 2022,
  vehicleId: 'XD-765',
  passengerCapacity: 10,
  approvalStatus: 'approved',
}));

const DEMO_JETSKIS: JetSkiPricing[] = Array.from({ length: 50 }, (_, i) => ({
  id: `jetski-${i + 1}`,
  title: 'Wave Runner Pro',
  year: 2023,
  vehicleId: `WR-${100 + i}`,
  passengerCapacity: 2,
  approvalStatus: 'approved',
}));

type VehicleType = 'car' | 'yacht' | 'jetski';

export default function RentAVehicleManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<VehicleType>('car');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [currentPage, setCurrentPage] = useState(1);

  // Get current data based on active tab
  const getCurrentData = () => {
    switch (activeTab) {
      case 'car':
        return DEMO_CARS;
      case 'yacht':
        return DEMO_YACHTS;
      case 'jetski':
        return DEMO_JETSKIS;
      default:
        return [];
    }
  };

  // Filter and sort
  const filteredData = useMemo(() => {
    const data = getCurrentData();
    return data.filter((item) => {
      const searchLower = searchQuery.toLowerCase();
      if ('brandName' in item) {
        return (
          item.brandName.toLowerCase().includes(searchLower) ||
          item.variant.toLowerCase().includes(searchLower) ||
          item.vehicleId.toLowerCase().includes(searchLower)
        );
      } else {
        return (
          item.title.toLowerCase().includes(searchLower) ||
          item.vehicleId.toLowerCase().includes(searchLower)
        );
      }
    });
  }, [searchQuery, activeTab]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / parseInt(itemsPerPage));
  const paginatedData = filteredData.slice(
    (currentPage - 1) * parseInt(itemsPerPage),
    currentPage * parseInt(itemsPerPage)
  );

  const handleViewDetails = (id: string) => {
    navigate(`/manage-companies/pricing-approvals/rent-a-vehicle/${activeTab}/${id}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50';
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'disapproved':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const renderTableContent = () => {
    if (activeTab === 'car') {
      return (
        <>
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                SR No.
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Brand Name
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Variant
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Year
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Vehicle ID
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Car Type
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Approval Status
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {(paginatedData as VehiclePricing[]).map((car, index) => (
              <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                  {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                </td>
                <td className="px-6 py-5 text-[14px] text-gray-900">
                  {car.brandName}
                </td>
                <td className="px-6 py-5 text-[14px] text-gray-900">{car.variant}</td>
                <td className="px-6 py-5 text-[14px] text-gray-900">{car.year}</td>
                <td className="px-6 py-5 text-[14px] text-gray-900">
                  {car.vehicleId}
                </td>
                <td className="px-6 py-5 text-[14px] text-gray-900">{car.carType}</td>
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium capitalize ${getStatusColor(
                      car.approvalStatus
                    )}`}
                  >
                    {car.approvalStatus}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <button
                    onClick={() => handleViewDetails(car.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye className="w-5 h-5 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </>
      );
    } else {
      const isYacht = activeTab === 'yacht';
      return (
        <>
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                SR No.
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Title
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Year
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Vehicle ID
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Passenger Capacity
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Approval Status
              </th>
              <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide whitespace-nowrap">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {(paginatedData as YachtPricing[]).map((item, index) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                  {(currentPage - 1) * parseInt(itemsPerPage) + index + 1}
                </td>
                <td className="px-6 py-5 text-[14px] text-gray-900">{item.title}</td>
                <td className="px-6 py-5 text-[14px] text-gray-900">{item.year}</td>
                <td className="px-6 py-5 text-[14px] text-gray-900">
                  {item.vehicleId}
                </td>
                <td className="px-6 py-5 text-[14px] text-gray-900">
                  {item.passengerCapacity}
                </td>
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium capitalize ${getStatusColor(
                      item.approvalStatus
                    )}`}
                  >
                    {item.approvalStatus}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <button
                    onClick={() => handleViewDetails(item.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <Eye className="w-5 h-5 text-gray-600" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </>
      );
    }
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
        <button className="pb-3 px-1 text-[15px] font-medium text-primary transition-colors relative">
          Rent a Vehicle
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        </button>
      </div>

      {/* Vehicle Type Tabs */}
      <div className="flex items-center gap-8 mb-6 border-b border-gray-200">
        <button
          onClick={() => {
            setActiveTab('car');
            setCurrentPage(1);
          }}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'car' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Car
          {activeTab === 'car' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => {
            setActiveTab('yacht');
            setCurrentPage(1);
          }}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'yacht' ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Yacht
          {activeTab === 'yacht' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
        <button
          onClick={() => {
            setActiveTab('jetski');
            setCurrentPage(1);
          }}
          className={`pb-3 px-1 text-[15px] font-medium transition-colors relative ${
            activeTab === 'jetski'
              ? 'text-primary'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Jet Ski
          {activeTab === 'jetski' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
          )}
        </button>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4 mb-6">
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
            onChange={(e) => setSortBy(e.target.value)}
            options={[
              { value: 'name', label: 'Sort by Name' },
              { value: 'year', label: 'Sort by Year' },
              { value: 'status', label: 'Sort by Status' },
            ]}
            placeholder="Sort"
          />

          {/* Items per page */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Show</span>
            <Select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(e.target.value)}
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
          <table className="w-full">{renderTableContent()}</table>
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
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

