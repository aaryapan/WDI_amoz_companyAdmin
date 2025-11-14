import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Button, Input, Select } from '@/components/ui';
import { ImageUpload } from '@/components/products';
import { ProductFormData } from '@/types/product.types';
import { useApp } from '@/contexts/AppContext';
import { ROUTES } from '@/Routes/routes';

const CATEGORY_OPTIONS = [
  { value: 'cleaning', label: 'Cleaning' },
  { value: 'electrical', label: 'Electrical' },
  { value: 'plumbing', label: 'Plumbing' },
];

const SUBCATEGORY_OPTIONS = [
  { value: 'home-cleaning', label: 'Home Cleaning' },
  { value: 'office-cleaning', label: 'Office Cleaning' },
];

const SUPPLIER_OPTIONS = [
  { value: 'supplier1', label: 'Supplier 1' },
  { value: 'supplier2', label: 'Supplier 2' },
];

const BRAND_OPTIONS = [
  { value: 'brand1', label: 'Brand 1' },
  { value: 'brand2', label: 'Brand 2' },
];

const COD_OPTIONS = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

/**
 * AddProduct Page
 * Add new product with all details
 * Follows WDI Coding Standards
 */
export default function AddProduct() {
  const navigate = useNavigate();
  const { showNotification } = useApp();

  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    category: '',
    subCategory: '',
    price: '',
    stock: '',
    threshold: '',
    description: '',
    brand: '',
    supplier: '',
    serviceName: '',
    deliveryCost: '',
    deliveryTime: '',
    isReturnable: false,
    isExchangeable: false,
    image: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof ProductFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      showNotification('error', 'Product name is required');
      return;
    }
    if (!formData.category) {
      showNotification('error', 'Category is required');
      return;
    }
    if (!formData.subCategory) {
      showNotification('error', 'Sub-category is required');
      return;
    }
    if (!formData.image) {
      showNotification('error', 'Product image is required');
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      showNotification('success', 'Product added successfully!');
      navigate('/products');
    } catch (error) {
      showNotification('error', 'Failed to add product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/products');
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
        <span className="text-gray-600">Booking history details</span>
        <span className="text-gray-400">/</span>
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Olivia rhye
        </button>
        <span className="text-gray-400">/</span>
        <button onClick={() => navigate('/customers')} className="text-primary hover:underline">
          Manage customers
        </button>
      </div>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Edit Product Details</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="space-y-6">
          {/* Product Image Upload */}
          <ImageUpload
            value={formData.image}
            onChange={(file) => handleChange('image', file)}
            showActions={false}
          />

          {/* Category & Sub-Category */}
          <div className="grid grid-cols-2 gap-6">
            <Select
              label="Category"
              placeholder="Select category"
              value={formData.category}
              onChange={(value) => handleChange('category', value)}
              options={CATEGORY_OPTIONS}
            />
            <Select
              label="Sub-Category"
              placeholder="Select sub-category"
              value={formData.subCategory}
              onChange={(value) => handleChange('subCategory', value)}
              options={SUBCATEGORY_OPTIONS}
            />
          </div>

          {/* Product Name & Brand */}
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Product Name"
              placeholder="Enter product name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            <Select
              label="Select Brand Name"
              placeholder="Select brand"
              value={formData.brand}
              onChange={(value) => handleChange('brand', value)}
              options={BRAND_OPTIONS}
            />
          </div>

          {/* Supplier */}
          <Select
            label="Select Supplier"
            placeholder="Select supplier"
            value={formData.supplier}
            onChange={(value) => handleChange('supplier', value)}
            options={SUPPLIER_OPTIONS}
          />

          {/* Price & COD Eligibility */}
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Price"
              placeholder="OMR"
              value={formData.price}
              onChange={(e) => handleChange('price', e.target.value)}
            />
            <Select
              label="COD Eligibility"
              placeholder="Select option"
              value=""
              onChange={() => {}}
              options={COD_OPTIONS}
            />
          </div>

          {/* Stock & Threshold */}
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Stock"
              type="number"
              placeholder="Enter stock quantity"
              value={formData.stock}
              onChange={(e) => handleChange('stock', e.target.value)}
            />
            <Input
              label="Threshold"
              type="number"
              placeholder="Enter threshold"
              value={formData.threshold}
              onChange={(e) => handleChange('threshold', e.target.value)}
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-[14px] font-medium text-gray-700 mb-2 block">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Enter product description"
              className="w-full h-32 px-4 py-3 bg-primary-light rounded-input border border-transparent focus:outline-none focus:ring-2 focus:ring-primary resize-none text-[16px] text-gray-800 placeholder:text-gray-400"
            />
          </div>

          {/* Edit Service Details Section */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-[18px] font-semibold text-gray-900 mb-4">Edit Service Details</h3>
            
            <div className="space-y-4">
              {/* Service Name & Delivery Cost */}
              <div className="grid grid-cols-2 gap-6">
                <Input
                  label="Service Name"
                  placeholder="Enter service name"
                  value={formData.serviceName}
                  onChange={(e) => handleChange('serviceName', e.target.value)}
                />
                <Input
                  label="Delivery Cost"
                  placeholder="OMR"
                  value={formData.deliveryCost}
                  onChange={(e) => handleChange('deliveryCost', e.target.value)}
                />
              </div>

              {/* Delivery Time */}
              <Input
                label="Delivery Time"
                placeholder="Enter delivery time"
                value={formData.deliveryTime}
                onChange={(e) => handleChange('deliveryTime', e.target.value)}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
              className="bg-[#e6e6e6] text-[#727272] hover:bg-[#d6d6d6] px-8"
            >
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting} className="px-8">
              Save
            </Button>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}

