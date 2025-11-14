import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { ServiceRatingDisplay } from '@/components/services';
import { Service, ServiceType } from '@/types/service.types';
import { ROUTES } from '@/Routes/routes';
import { Pencil } from 'lucide-react';

// Demo service data
const getDemoService = (serviceId: string, serviceType: ServiceType): Service | null => {
  const services: Record<ServiceType, Partial<Service>> = {
    'cleaning': {
      serviceCategory: 'Home Cleaning',
      serviceDetails: 'Apartment Cleaning',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue.',
    },
    'electrical': {
      serviceCategory: 'Fan Installation/Repair',
      serviceDetails: 'Electrical',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue.',
    },
    'rent-a-vehicle': {
      serviceCategory: 'Commercial Vehicles',
      serviceDetails: 'Rent a Vehicle',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue.',
    },
    'plumbing': {
      serviceCategory: 'Tap',
      serviceDetails: 'Rent a Vehicle',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue.',
    },
    'turf-booking': {
      serviceCategory: 'Turf Booking',
      serviceDetails: 'Turf Booking Service',
      description: 'Professional turf booking services',
    },
    'personal-driving-instructor': {
      serviceCategory: 'Personal Driving Instructor',
      serviceDetails: 'Driving Instruction',
      description: 'Professional driving instruction services',
    },
    'gas-cylinder-booking': {
      serviceCategory: 'Gas Cylinder Booking',
      serviceDetails: 'Gas Cylinder Service',
      description: 'Professional gas cylinder booking services',
    },
  };

  const serviceData = services[serviceType];
  if (!serviceData) return null;

  const imageMap: Record<ServiceType, string> = {
    'cleaning': 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
    'electrical': 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800',
    'rent-a-vehicle': 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    'plumbing': 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800',
    'turf-booking': 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800',
    'personal-driving-instructor': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800',
    'gas-cylinder-booking': 'https://images.unsplash.com/photo-1607400201515-c2c41c07d307?w=800',
  };

  return {
    id: serviceId,
    serviceType,
    serviceCategory: serviceData.serviceCategory || '',
    serviceDetails: serviceData.serviceDetails || '',
    price: 250,
    currency: 'OMR',
    image: imageMap[serviceType],
    rating: 4.7,
    totalReviews: 2849,
    category: 'Residential',
    createdDate: '12 Feb 2025',
    lastUpdated: '07 Dec 2024',
    description: serviceData.description || '',
    status: 'active',
    ratingDistribution: {
      5: 2344,
      4: 245,
      3: 165,
      2: 10,
      1: 5,
    },
    reviews: [
      {
        id: '1',
        serviceId,
        rating: 4,
        reviewer: 'Salim Al-Maamari',
        reviewText: 'Lorem ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
        date: '14 June 2025',
      },
      {
        id: '2',
        serviceId,
        rating: 4,
        reviewer: 'Salim Al-Maamari',
        reviewText: 'Lorem ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
        date: '14 June 2025',
      },
      {
        id: '3',
        serviceId,
        rating: 4,
        reviewer: 'Salim Al-Maamari',
        reviewText: 'Lorem ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
        date: '14 June 2025',
      },
    ],
  };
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
 * ServiceDetails Component
 * Shows detailed service information with ratings and reviews
 * Follows WDI Coding Standards
 */
export default function ServiceDetails() {
  const navigate = useNavigate();
  const { serviceType, serviceId } = useParams<{ serviceType: ServiceType; serviceId: string }>();

  if (!serviceType || !serviceId) {
    navigate('/services');
    return null;
  }

  const service = getDemoService(serviceId, serviceType);
  const serviceLabel = getServiceTypeLabel(serviceType);

  if (!service) {
    return <div>Service not found</div>;
  }

  const handleEdit = () => {
    navigate(`/services/${serviceType}/${serviceId}/edit`);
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
          onClick={() => navigate(`/services/${serviceType}`)}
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

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">
          {service.serviceDetails}
        </h1>
        <button
          onClick={handleEdit}
          className="flex items-center gap-2 px-5 py-2.5 border-2 border-primary text-primary rounded-lg text-[14px] font-medium hover:bg-primary hover:text-white transition-colors"
        >
          <Pencil className="w-4 h-4" />
          Edit
        </button>
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Hero Image */}
        <div className="w-full h-[350px] bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={service.image}
            alt={service.serviceDetails}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info Grid Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Category</h3>
              <p className="text-[16px] font-medium text-gray-900">{service.category}</p>
            </div>
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Created Date</h3>
              <p className="text-[16px] font-medium text-gray-900">{service.createdDate}</p>
            </div>
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Last Updated</h3>
              <p className="text-[16px] font-medium text-gray-900">{service.lastUpdated}</p>
            </div>
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Price</h3>
              <p className="text-[16px] font-medium text-gray-900">
                {service.currency} {service.price}
              </p>
            </div>
          </div>
        </div>

        {/* Service Details Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h2 className="text-[20px] font-semibold text-gray-900 mb-6">
            Service Details
          </h2>
          <div className="grid grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Category</h3>
              <p className="text-[16px] font-medium text-gray-900">{service.category}</p>
            </div>
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Created Date</h3>
              <p className="text-[16px] font-medium text-gray-900">{service.createdDate}</p>
            </div>
            <div>
              <h3 className="text-[14px] text-gray-600 mb-2">Last Updated</h3>
              <p className="text-[16px] font-medium text-gray-900">{service.lastUpdated}</p>
            </div>
          </div>
          <div>
            <h3 className="text-[14px] text-gray-600 mb-2">Description</h3>
            <p className="text-[16px] text-gray-700 leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>

        {/* Ratings and Reviews Card */}
        {service.ratingDistribution && service.reviews && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <ServiceRatingDisplay
              rating={service.rating}
              totalReviews={service.totalReviews}
              distribution={service.ratingDistribution}
              reviews={service.reviews}
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

