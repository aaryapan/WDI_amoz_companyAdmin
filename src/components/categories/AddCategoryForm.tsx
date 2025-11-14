import React, { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { ImageUpload } from '@/components/products';
import { CategoryFormData } from '@/types/category.types';
import { useApp } from '@/contexts/AppContext';

interface AddCategoryFormProps {
  onClose: () => void;
}

/**
 * AddCategoryForm Component
 * Form for adding new product category with sub-category
 * Follows WDI Coding Standards
 */
export const AddCategoryForm: React.FC<AddCategoryFormProps> = ({ onClose }) => {
  const { showNotification } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<CategoryFormData>({
    categoryName: '',
    subCategoryName: '',
    categoryImage: null,
    subCategoryImage: null,
  });

  const handleChange = (field: keyof CategoryFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.categoryName.trim()) {
      showNotification('error', 'Category name is required');
      return;
    }
    if (!formData.subCategoryName.trim()) {
      showNotification('error', 'Sub-category name is required');
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showNotification('success', 'Category added successfully!');
      onClose();
    } catch (error) {
      showNotification('error', 'Failed to add category. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-[24px] font-semibold text-gray-900">Add category</h2>

      {/* Category and Sub-Category Names */}
      <div className="grid grid-cols-2 gap-6">
        <Input
          label="Category"
          value={formData.categoryName}
          onChange={(e) => handleChange('categoryName', e.target.value)}
          placeholder="Enter category name"
        />
        <Input
          label="Sub-Category"
          value={formData.subCategoryName}
          onChange={(e) => handleChange('subCategoryName', e.target.value)}
          placeholder="Enter sub-category name"
        />
      </div>

      {/* Image Uploads */}
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="text-[14px] font-medium text-gray-700 mb-2 block">
            Add Category Image
          </label>
          <ImageUpload
            value={formData.categoryImage}
            onChange={(file) => handleChange('categoryImage', file)}
            showActions={false}
          />
        </div>
        <div>
          <label className="text-[14px] font-medium text-gray-700 mb-2 block">
            Add Sub-Category Image
          </label>
          <ImageUpload
            value={formData.subCategoryImage}
            onChange={(file) => handleChange('subCategoryImage', file)}
            showActions={false}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-4 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="bg-[#e6e6e6] text-[#727272] hover:bg-[#d6d6d6] px-8"
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting} className="px-8">
          Save
        </Button>
      </div>
    </form>
  );
};

