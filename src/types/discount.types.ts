/**
 * Discount Types and Interfaces
 * Following WDI Coding Standards
 */

export interface Discount {
  id: string;
  code: string;
  campaignName: string;
  percentage: number;
  maxRedeemableAmount?: number;
  duration: number; // in days
  applicableOn: string; // date
  numberOfUses: number;
  startDate: string;
  endDate: string;
  createdBy: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
  };
  status: 'active' | 'inactive';
  appliedTo: {
    type: 'category' | 'subcategory' | 'brand' | 'product';
    ids: string[];
  };
}

export interface DiscountFormData {
  codeName: string;
  percentageValue: string;
  maxRedeemableAmount: string;
  duration: string;
  applicableOn: string;
  numberOfUses: string;
  applyType: 'category' | 'subcategory' | 'brand' | 'product';
  selectedIds: string[];
}

export interface CategoryOption {
  id: string;
  name: string;
  image: string;
  selected: boolean;
}

export interface SubCategoryGroup {
  categoryId: string;
  categoryName: string;
  subCategories: {
    id: string;
    name: string;
    icon: string;
    selected: boolean;
  }[];
}

export interface BrandOption {
  id: string;
  name: string;
  image: string;
  selected: boolean;
}

export interface ProductOption {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  image: string;
  selected: boolean;
}

