import React, { useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Select } from '@/components/ui';
import { ServiceType, ServiceFormData } from '@/types/service.types';
import { ROUTES } from '@/Routes/routes';
import { Trash2, RefreshCw } from 'lucide-react';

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

const getServiceCategories = (type: ServiceType): string[] => {
  const categories: Record<ServiceType, string[]> = {
    'cleaning': ['Home Cleaning', 'Office Cleaning', 'Deep Cleaning'],
    'electrical': ['Electrical', 'Fan Installation/Repair', 'Wiring'],
    'rent-a-vehicle': ['Rent a vehicle', 'Commercial Vehicles', 'Personal Vehicles'],
    'plumbing': ['Tap', 'Pipe Repair', 'Water Heater'],
    'turf-booking': ['Football', 'Cricket', 'Multi-Sport'],
    'personal-driving-instructor': ['Car', 'Bike', 'Heavy Vehicle'],
    'gas-cylinder-booking': ['Domestic', 'Commercial'],
  };
  return categories[type] || [];
};

/**
 * EditService Component
 * Edit or Add a service
 * Follows WDI Coding Standards
 */
export default function EditService() {
  const navigate = useNavigate();
  const { serviceType, serviceId } = useParams<{ serviceType: ServiceType; serviceId: string }>();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEditMode = !!serviceId;
  const serviceLabel = serviceType ? getServiceTypeLabel(serviceType) : '';

  const getInitialData = (): ServiceFormData => {
    if (!isEditMode) {
      return {
        serviceCategory: '',
        serviceDetails: '',
        price: '',
        description: '',
        image: null,
      };
    }

    const dataMap: Record<ServiceType, ServiceFormData> = {
      'cleaning': {
        serviceCategory: 'Home Cleaning',
        serviceDetails: '1BHK House cleaning',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800',
      },
      'electrical': {
        serviceCategory: 'Electrical',
        serviceDetails: 'Fan Installation/Repair',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800',
      },
      'rent-a-vehicle': {
        serviceCategory: 'Rent a vehicle',
        serviceDetails: 'Pick up & drop',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      },
      'plumbing': {
        serviceCategory: 'Tap',
        serviceDetails: 'Tap Repair',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800',
      },
      'turf-booking': {
        serviceCategory: 'Football',
        serviceDetails: 'Turf Booking',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800',
      },
      'personal-driving-instructor': {
        serviceCategory: 'Car',
        serviceDetails: 'Driving Lessons',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800',
      },
      'gas-cylinder-booking': {
        serviceCategory: 'Domestic',
        serviceDetails: 'Gas Cylinder',
        price: '250',
        description: 'Cleaning',
        image: 'https://images.unsplash.com/photo-1607400201515-c2c41c07d307?w=800',
      },
    };

    return serviceType ? dataMap[serviceType] : dataMap['cleaning'];
  };

  const [formData, setFormData] = useState<ServiceFormData>(getInitialData());

  const handleInputChange = (field: keyof ServiceFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageReplace = () => {
    fileInputRef.current?.click();
  };

  const handleImageDelete = () => {
    setFormData((prev) => ({ ...prev, image: null }));
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, image: imageUrl }));
    }
  };

  const handleSave = () => {
    console.log('Save service:', formData);
    // In production: API call to save service
    navigate(`/services/${serviceType}`);
  };

  const handleCancel = () => {
    navigate(`/services/${serviceType}`);
  };

  if (!serviceType) {
    navigate('/services');
    return null;
  }

  const serviceCategories = getServiceCategories(serviceType);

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
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">
          {isEditMode ? 'Edit Details' : 'Add Service'}
        </h1>
      </div>

      {/* Form */}
      <div className="space-y-8">
        {/* Image Section */}
        <div className="relative w-full h-[400px] bg-gray-100 rounded-lg overflow-hidden">
          {formData.image ? (
            <>
              <img
                src={typeof formData.image === 'string' ? formData.image : URL.createObjectURL(formData.image)}
                alt="Service"
                className="w-full h-full object-cover"
              />
              {/* Overlay Buttons */}
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black bg-opacity-20">
                <button
                  onClick={handleImageReplace}
                  className="flex items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-lg text-[14px] font-medium hover:bg-gray-50 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  Replace
                </button>
                <button
                  onClick={handleImageDelete}
                  className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-lg text-[14px] font-medium hover:bg-red-600 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                  Delete
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <button
                onClick={handleImageReplace}
                className="px-6 py-3 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
              >
                Upload Image
              </button>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-2 gap-6">
          {/* Service Category */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Service Category
            </label>
            <Select
              value={formData.serviceCategory}
              onChange={(value) => handleInputChange('serviceCategory', value)}
              placeholder="Select category"
              options={serviceCategories.map((category) => ({
                value: category,
                label: category,
              }))}
            />
          </div>

          {/* Service Details */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Service Details
            </label>
            <input
              type="text"
              value={formData.serviceDetails}
              onChange={(e) => handleInputChange('serviceDetails', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Enter service details"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-gray-500">
                OMR
              </span>
              <input
                type="text"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="w-full pl-14 pr-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            rows={6}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Enter description"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <button
            onClick={handleCancel}
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg text-[14px] font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
          >
            Save
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

