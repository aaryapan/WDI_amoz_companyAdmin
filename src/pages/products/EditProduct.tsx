import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
  { value: 'supplier1', label: 'Cleaning' },
  { value: 'supplier2', label: 'Supplier 2' },
];

const BRAND_OPTIONS = [
  { value: 'brand1', label: 'Home Cleaning' },
  { value: 'brand2', label: 'Brand 2' },
];

/**
 * EditProduct Page
 * Edit existing product details
 * Follows WDI Coding Standards
 */
export default function EditProduct() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { showNotification } = useApp();

  const [formData, setFormData] = useState<ProductFormData>({
    name: 'Cleaning',
    category: 'cleaning',
    subCategory: 'home-cleaning',
    price: '',
    stock: '',
    threshold: '',
    description: 'Cleaning',
    brand: 'brand1',
    supplier: 'supplier1',
    serviceName: 'Cleaning',
    deliveryCost: 'OMR',
    deliveryTime: '-',
    isReturnable: true,
    isExchangeable: false,
    image: 'https://via.placeholder.com/200',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof ProductFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      showNotification('success', 'Product updated successfully!');
      navigate('/products');
    } catch (error) {
      showNotification('error', 'Failed to update product. Please try again.');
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
          {/* Product Image */}
          <ImageUpload
            value={formData.image}
            onChange={(file) => handleChange('image', file)}
            showActions
          />

          {/* Category & Sub-Category */}
          <div className="grid grid-cols-2 gap-6">
            <Select
              label="Category"
              value={formData.category}
              onChange={(value) => handleChange('category', value)}
              options={CATEGORY_OPTIONS}
            />
            <Select
              label="Sub-Category"
              value={formData.subCategory}
              onChange={(value) => handleChange('subCategory', value)}
              options={SUBCATEGORY_OPTIONS}
            />
          </div>

          {/* Product Name & Brand */}
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Product Name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            <Select
              label="Select Brand Name"
              value={formData.brand}
              onChange={(value) => handleChange('brand', value)}
              options={BRAND_OPTIONS}
            />
          </div>

          {/* Supplier & Price */}
          <div className="grid grid-cols-2 gap-6">
            <Select
              label="Select Supplier"
              value={formData.supplier}
              onChange={(value) => handleChange('supplier', value)}
              options={SUPPLIER_OPTIONS}
            />
            <Input
              label="Price"
              value={formData.price}
              onChange={(e) => handleChange('price', e.target.value)}
              placeholder="OMR"
            />
          </div>

          {/* Stock & Threshold */}
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Stock"
              type="number"
              value={formData.stock}
              onChange={(e) => handleChange('stock', e.target.value)}
            />
            <Input
              label="Threshold"
              type="number"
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
              className="w-full h-32 px-4 py-3 bg-primary-light rounded-input border border-transparent focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>

          {/* Service Details */}
          <div className="grid grid-cols-2 gap-6">
            <Input
              label="Service Name"
              value={formData.serviceName}
              onChange={(e) => handleChange('serviceName', e.target.value)}
            />
            <Input
              label="Delivery Cost"
              value={formData.deliveryCost}
              onChange={(e) => handleChange('deliveryCost', e.target.value)}
              placeholder="OMR"
            />
          </div>

          <Input
            label="Delivery Time"
            value={formData.deliveryTime}
            onChange={(e) => handleChange('deliveryTime', e.target.value)}
          />

          {/* Checkboxes */}
          <div>
            <label className="text-[14px] font-medium text-gray-700 mb-3 block">
              Select The Following
            </label>
            <div className="flex gap-8">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isReturnable}
                  onChange={(e) => handleChange('isReturnable', e.target.checked)}
                  className="w-5 h-5 text-primary focus:ring-primary rounded"
                />
                <span className="text-[14px] text-gray-700">Non Returnable</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isExchangeable}
                  onChange={(e) => handleChange('isExchangeable', e.target.checked)}
                  className="w-5 h-5 text-primary focus:ring-primary rounded"
                />
                <span className="text-[14px] text-gray-700">Non Exchangeable</span>
              </label>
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

