import React, { useState } from 'react';
import { Modal, Button, Input } from '@/components/ui';
import { CategoryTagSelect } from './CategoryTagSelect';
import { BrandFormData } from '@/types/category.types';
import { useApp } from '@/contexts/AppContext';

interface AddBrandModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Demo options
const CATEGORY_OPTIONS = [
  { value: 'cleaning', label: 'Cleaning' },
  { value: 'electrical', label: 'Electrical' },
  { value: 'plumbing', label: 'Plumbing' },
];

const SUBCATEGORY_OPTIONS = [
  { value: 'home-cleaning', label: 'Home Cleaning' },
  { value: 'office-cleaning', label: 'Office Cleaning' },
  { value: 'deep-cleaning', label: 'Deep Cleaning' },
];

/**
 * AddBrandModal Component
 * Modal for adding new brand with category associations
 * Follows WDI Coding Standards
 */
export const AddBrandModal: React.FC<AddBrandModalProps> = ({ open, onOpenChange }) => {
  const { showNotification } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<BrandFormData>({
    brandName: '',
    selectedCategories: [],
    selectedSubCategories: [],
  });

  const handleChange = (field: keyof BrandFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.brandName.trim()) {
      showNotification('error', 'Brand name is required');
      return;
    }
    if (formData.selectedCategories.length === 0) {
      showNotification('error', 'Please select at least one category');
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showNotification('success', 'Brand added successfully!');
      onOpenChange(false);
      // Reset form
      setFormData({
        brandName: '',
        selectedCategories: [],
        selectedSubCategories: [],
      });
    } catch (error) {
      showNotification('error', 'Failed to add brand. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      className="max-w-3xl"
      showCloseButton={false}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-[24px] font-semibold text-gray-900">Add Brand</h2>

        {/* Brand Name */}
        <Input
          label="Brand Name"
          value={formData.brandName}
          onChange={(e) => handleChange('brandName', e.target.value)}
          placeholder="Enter brand name"
        />

        {/* Category Multi-Select */}
        <CategoryTagSelect
          label="Category"
          options={CATEGORY_OPTIONS}
          selectedValues={formData.selectedCategories}
          onChange={(values) => handleChange('selectedCategories', values)}
          placeholder="Select categories"
        />

        {/* Sub-Category Multi-Select */}
        <CategoryTagSelect
          label="Sub-Category"
          options={SUBCATEGORY_OPTIONS}
          selectedValues={formData.selectedSubCategories}
          onChange={(values) => handleChange('selectedSubCategories', values)}
          placeholder="Select sub-categories"
        />

        {/* Actions */}
        <div className="flex justify-end gap-4 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={() => onOpenChange(false)}
            className="bg-[#e6e6e6] text-[#727272] hover:bg-[#d6d6d6] px-8"
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="px-8">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
};

