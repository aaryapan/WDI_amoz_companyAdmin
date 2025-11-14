import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Button, Input } from '@/components/ui';
import {
  CategoryCard,
  SubCategorySection,
  BrandGrid,
  ProductTable,
} from '@/components/discounts';
import { DiscountFormData, CategoryOption, SubCategoryGroup, BrandOption, ProductOption } from '@/types/discount.types';
import { useApp } from '@/contexts/AppContext';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_CATEGORIES: CategoryOption[] = [
  { id: 'cat-1', name: 'Electronics', image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?w=300&h=200&fit=crop', selected: false },
  { id: 'cat-2', name: 'Cosmetics', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=200&fit=crop', selected: false },
  { id: 'cat-3', name: 'Cleaning products', image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=300&h=200&fit=crop', selected: false },
  { id: 'cat-4', name: 'Bathroom Products', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=300&h=200&fit=crop', selected: false },
  { id: 'cat-5', name: 'Electrical appliances', image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=300&h=200&fit=crop', selected: false },
  { id: 'cat-6', name: 'Personal care', image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300&h=200&fit=crop', selected: false },
];

const DEMO_SUBCATEGORIES: SubCategoryGroup[] = [
  {
    categoryId: 'cat-1',
    categoryName: 'Electronics',
    subCategories: [
      { id: 'sub-1-1', name: 'Mobile Phone', icon: '📱', selected: false },
      { id: 'sub-1-2', name: 'Laptop', icon: '💻', selected: false },
      { id: 'sub-1-3', name: 'Smartwatch', icon: '⌚', selected: false },
      { id: 'sub-1-4', name: 'Tablet', icon: '📱', selected: false },
      { id: 'sub-1-5', name: 'Desktop Computer', icon: '🖥️', selected: false },
    ],
  },
  {
    categoryId: 'cat-2',
    categoryName: 'Cosmetics',
    subCategories: [
      { id: 'sub-2-1', name: 'Face Cream', icon: '🧴', selected: false },
      { id: 'sub-2-2', name: 'Lipstick', icon: '💄', selected: false },
      { id: 'sub-2-3', name: 'Foundation', icon: '🧴', selected: false },
      { id: 'sub-2-4', name: 'Mascara', icon: '💄', selected: false },
      { id: 'sub-2-5', name: 'Perfume', icon: '🧴', selected: false },
      { id: 'sub-2-6', name: 'Nail Polish', icon: '💅', selected: false },
      { id: 'sub-2-7', name: 'Eye Shadow', icon: '👁️', selected: false },
    ],
  },
  {
    categoryId: 'cat-3',
    categoryName: 'Cleaning products',
    subCategories: [
      { id: 'sub-3-1', name: 'Floor Cleaner', icon: '🧹', selected: false },
      { id: 'sub-3-2', name: 'Glass Cleaner', icon: '🪟', selected: false },
      { id: 'sub-3-3', name: 'Disinfectant', icon: '🧴', selected: false },
      { id: 'sub-3-4', name: 'Detergent', icon: '🧼', selected: false },
    ],
  },
];

const DEMO_BRANDS: BrandOption[] = Array.from({ length: 15 }, (_, i) => ({
  id: `brand-${i + 1}`,
  name: i === 0 ? 'Phillips' : 'Samsung',
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
  selected: false,
}));

const DEMO_PRODUCTS: ProductOption[] = Array.from({ length: 10 }, (_, i) => ({
  id: `product-${i + 1}`,
  name: 'Lorem ipsum',
  category: 'Cleaning',
  subCategory: 'Home Cleaning',
  image: 'https://images.unsplash.com/photo-1585421514738-01798e348b17?w=100&h=100&fit=crop',
  selected: false,
}));

type TabType = 'category' | 'subcategory' | 'brand' | 'product';

/**
 * AddDiscount Page
 * Add new discount with category/subcategory/brand/product selection
 * Follows WDI Coding Standards
 */
export default function AddDiscount() {
  const navigate = useNavigate();
  const { showNotification } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('category');

  const [formData, setFormData] = useState<DiscountFormData>({
    codeName: '',
    percentageValue: '',
    maxRedeemableAmount: '',
    duration: '',
    applicableOn: '',
    numberOfUses: '',
    applyType: 'category',
    selectedIds: [],
  });

  const [categories, setCategories] = useState<CategoryOption[]>(DEMO_CATEGORIES);
  const [subCategories, setSubCategories] = useState<SubCategoryGroup[]>(DEMO_SUBCATEGORIES);
  const [brands, setBrands] = useState<BrandOption[]>(DEMO_BRANDS);
  const [products, setProducts] = useState<ProductOption[]>(DEMO_PRODUCTS);

  const handleChange = (field: keyof DiscountFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleToggleCategory = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, selected: !cat.selected } : cat))
    );
  };

  const handleToggleSubCategory = (id: string) => {
    setSubCategories((prev) =>
      prev.map((group) => ({
        ...group,
        subCategories: group.subCategories.map((sub) =>
          sub.id === id ? { ...sub, selected: !sub.selected } : sub
        ),
      }))
    );
  };

  const handleToggleBrand = (id: string) => {
    setBrands((prev) =>
      prev.map((brand) => (brand.id === id ? { ...brand, selected: !brand.selected } : brand))
    );
  };

  const handleToggleProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id ? { ...product, selected: !product.selected } : product
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.codeName.trim()) {
      showNotification('error', 'Code name is required');
      return;
    }
    if (!formData.percentageValue.trim()) {
      showNotification('error', 'Percentage value is required');
      return;
    }

    // Collect selected IDs based on active tab
    const selectedIds =
      activeTab === 'category'
        ? categories.filter((c) => c.selected).map((c) => c.id)
        : activeTab === 'subcategory'
        ? subCategories.flatMap((g) => g.subCategories.filter((s) => s.selected).map((s) => s.id))
        : activeTab === 'brand'
        ? brands.filter((b) => b.selected).map((b) => b.id)
        : products.filter((p) => p.selected).map((p) => p.id);

    if (selectedIds.length === 0) {
      showNotification('error', `Please select at least one ${activeTab}`);
      return;
    }

    setIsSubmitting(true);

    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      showNotification('success', 'Discount applied successfully!');
      navigate('/products/discounts');
    } catch (error) {
      showNotification('error', 'Failed to apply discount. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/products/discounts');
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
        <span className="text-gray-600">Product & discount management</span>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Discount Module</span>
      </div>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Add Discount</h1>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Form Fields */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Code Name & Percentage */}
            <Input
              label="Code Name"
              value={formData.codeName}
              onChange={(e) => handleChange('codeName', e.target.value)}
              placeholder="Enter code name"
            />
            <div>
              <label className="text-[14px] font-medium text-gray-700 mb-2 block">
                Percentage Value
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.percentageValue}
                  onChange={(e) => handleChange('percentageValue', e.target.value)}
                  placeholder="Enter percentage"
                  className="w-full h-[52px] pr-12 px-4 bg-primary-light rounded-input border border-transparent focus:outline-none focus:ring-2 focus:ring-primary text-[16px] text-gray-800"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[16px] text-gray-600 font-medium">
                  %
                </span>
              </div>
            </div>

            {/* Maximum Redeemable Amount & Duration */}
            <Input
              label="Maximum Redeemable Amount"
              value={formData.maxRedeemableAmount}
              onChange={(e) => handleChange('maxRedeemableAmount', e.target.value)}
              placeholder="Enter amount"
            />
            <div>
              <label className="text-[14px] font-medium text-gray-700 mb-2 block">Duration</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(e) => handleChange('duration', e.target.value)}
                  placeholder="Enter duration"
                  className="w-full h-[52px] pr-16 px-4 bg-primary-light rounded-input border border-transparent focus:outline-none focus:ring-2 focus:ring-primary text-[16px] text-gray-800"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[16px] text-gray-600 font-medium">
                  Days
                </span>
              </div>
            </div>

            {/* Applicable On & Number Of Uses */}
            <Input
              label="Applicable On"
              value={formData.applicableOn}
              onChange={(e) => handleChange('applicableOn', e.target.value)}
              placeholder="Select date"
              type="date"
            />
            <Input
              label="Number Of Uses"
              value={formData.numberOfUses}
              onChange={(e) => handleChange('numberOfUses', e.target.value)}
              placeholder="Enter number"
              type="number"
            />
          </div>
        </div>

        {/* Apply Discount By Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-[20px] font-semibold text-gray-900 mb-6">Apply Discount By</h2>

          {/* Tabs */}
          <div className="flex gap-6 border-b border-gray-200 mb-6">
            {(['category', 'subcategory', 'brand', 'product'] as TabType[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-[16px] font-medium capitalize transition-colors relative ${
                  activeTab === tab ? 'text-primary' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab === 'subcategory' ? 'Subcategory' : tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            {activeTab === 'category' && (
              <div className="grid grid-cols-3 gap-4">
                {categories.map((category) => (
                  <CategoryCard
                    key={category.id}
                    {...category}
                    onToggle={handleToggleCategory}
                  />
                ))}
              </div>
            )}

            {activeTab === 'subcategory' && (
              <div>
                {subCategories.map((group) => (
                  <SubCategorySection
                    key={group.categoryId}
                    categoryName={group.categoryName}
                    subCategories={group.subCategories}
                    onToggle={handleToggleSubCategory}
                  />
                ))}
              </div>
            )}

            {activeTab === 'brand' && (
              <BrandGrid brands={brands} onToggle={handleToggleBrand} />
            )}

            {activeTab === 'product' && (
              <ProductTable products={products} onToggle={handleToggleProduct} />
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="secondary"
            onClick={handleCancel}
            className="bg-[#e6e6e6] text-[#727272] hover:bg-[#d6d6d6] px-8"
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} className="px-8">
            Apply Discount
          </Button>
        </div>
      </form>
    </DashboardLayout>
  );
}

