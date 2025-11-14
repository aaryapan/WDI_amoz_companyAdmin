import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Service, ServiceType } from '@/types/service.types';
import { ROUTES } from '@/Routes/routes';
import { Eye, Pencil, Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react';

// Demo data for different service types
const getDemoServices = (type: ServiceType): Service[] => {
  const cleaningServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `clean-${i + 1}`,
    serviceType: 'cleaning',
    serviceCategory: ['Home Cleaning', 'Plumbing Repair', 'Electrical Work'][i % 3],
    serviceDetails: 'Residential cleaning',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400',
    rating: 4.5,
    totalReviews: 2849,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional cleaning service',
    status: 'active',
  }));

  const electricalServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `elec-${i + 1}`,
    serviceType: 'electrical',
    serviceCategory: 'Fan Installation/Repair',
    serviceDetails: 'New wiring, rewiring',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400',
    rating: 4.5,
    totalReviews: 1234,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional electrical service',
    status: 'active',
  }));

  const vehicleServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `vehicle-${i + 1}`,
    serviceType: 'rent-a-vehicle',
    serviceCategory: 'Commercial Vehicles',
    serviceDetails: 'One-way Drop Services',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400',
    rating: 4.5,
    totalReviews: 1876,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional vehicle rental service',
    status: 'active',
  }));

  const plumbingServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `plumb-${i + 1}`,
    serviceType: 'plumbing',
    serviceCategory: 'Commercial Vehicles',
    serviceDetails: 'One-way Drop Services',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400',
    rating: 4.5,
    totalReviews: 1543,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional plumbing service',
    status: 'active',
  }));

  const turfServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `turf-${i + 1}`,
    serviceType: 'turf-booking',
    serviceCategory: 'Football',
    serviceDetails: 'Turf Booking Service',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400',
    rating: 4.5,
    totalReviews: 1892,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional turf booking service',
    status: 'active',
  }));

  const drivingServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `driving-${i + 1}`,
    serviceType: 'personal-driving-instructor',
    serviceCategory: 'Car',
    serviceDetails: 'Driving Lessons',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400',
    rating: 4.5,
    totalReviews: 2156,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional driving instruction',
    status: 'active',
  }));

  const gasServices: Service[] = Array.from({ length: 10 }, (_, i) => ({
    id: `gas-${i + 1}`,
    serviceType: 'gas-cylinder-booking',
    serviceCategory: 'Domestic',
    serviceDetails: 'Gas Cylinder Service',
    price: 250,
    currency: 'OMR',
    image: 'https://images.unsplash.com/photo-1607400201515-c2c41c07d307?w=400',
    rating: 4.5,
    totalReviews: 1654,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: 'Professional gas cylinder service',
    status: 'active',
  }));

  switch (type) {
    case 'cleaning':
      return cleaningServices;
    case 'electrical':
      return electricalServices;
    case 'rent-a-vehicle':
      return vehicleServices;
    case 'plumbing':
      return plumbingServices;
    case 'turf-booking':
      return turfServices;
    case 'personal-driving-instructor':
      return drivingServices;
    case 'gas-cylinder-booking':
      return gasServices;
    default:
      return [];
  }
};

const getServiceTypeLabel = (type: ServiceType): string => {
  const labels: Record<ServiceType, string> = {
    'cleaning': 'Cleaning',
    'electrical': 'Electrical',
    'plumbing': 'Plumbing',
    'rent-a-vehicle': 'Rent a Vehicle',
    'turf-booking': 'Turf Booking',
    'personal-driving-instructor': 'Personal Driving Instructor',
    'gas-cylinder-booking': 'Gas Cylinder Booking',
  };
  return labels[type] || type;
};

/**
 * ServiceList Component
 * Generic service list for any service type
 * Follows WDI Coding Standards
 */
export default function ServiceList() {
  const navigate = useNavigate();
  const { serviceType } = useParams<{ serviceType: ServiceType }>();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const services = serviceType ? getDemoServices(serviceType) : [];
  const serviceLabel = serviceType ? getServiceTypeLabel(serviceType) : '';

  const handleView = (serviceId: string) => {
    navigate(`/services/${serviceType}/${serviceId}`);
  };

  const handleEdit = (serviceId: string) => {
    navigate(`/services/${serviceType}/${serviceId}/edit`);
  };

  const handleToggle = (serviceId: string) => {
    console.log('Toggle service:', serviceId);
    // In production: API call to toggle status
  };

  const handleAddService = () => {
    navigate(`/services/${serviceType}/add`);
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] mb-4">
        <button 
          onClick={() => navigate('/services')}
          className="text-primary hover:underline"
        >
          {serviceLabel}
        </button>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Manage Service</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button 
          onClick={() => navigate('/services')}
          className="text-primary hover:underline"
        >
          Manage Service
        </button>
      </div>

      {/* Header with Search and Add Button */}
      <div className="flex items-center justify-between gap-4 mb-6">
        {/* Search */}
        <div className="relative w-[400px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        {/* Add Button */}
        <button
          onClick={handleAddService}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Service
        </button>
      </div>

      {/* Services Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Service Category
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Service Details
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Image
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Rating
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {services.map((service, index) => (
                <tr key={service.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {service.serviceCategory}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {service.serviceDetails}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {service.currency} {service.price}
                  </td>
                  <td className="px-6 py-5">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 flex items-center justify-center">
                      <img
                        src={service.image}
                        alt={service.serviceCategory}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-[16px]">★</span>
                      <span>({service.rating})</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleView(service.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View"
                      >
                        <Eye className="w-5 h-5 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleEdit(service.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-5 h-5 text-gray-600" />
                      </button>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={service.status === 'active'}
                          onChange={() => handleToggle(service.id)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && setCurrentPage(page)}
                disabled={page === '...'}
                className={`px-3 py-1.5 text-[14px] rounded-lg transition-colors ${
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${page === '...' ? 'cursor-default hover:bg-transparent' : ''}`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

