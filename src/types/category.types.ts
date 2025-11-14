/**
 * Category and Brand Types
 * Following WDI Coding Standards
 */

export interface Category {
  id: string;
  name: string;
  image?: string;
  subCategories: SubCategory[];
  status: 'active' | 'inactive';
  createdAt?: string;
}

export interface SubCategory {
  id: string;
  name: string;
  categoryId: string;
  image?: string;
  status: 'active' | 'inactive';
}

export interface Brand {
  id: string;
  name: string;
  categories: string[]; // Array of category IDs
  subCategories: string[]; // Array of sub-category IDs
  status: 'active' | 'inactive';
  createdAt?: string;
}

export interface CategoryFormData {
  categoryName: string;
  subCategoryName: string;
  categoryImage: File | string | null;
  subCategoryImage: File | string | null;
}

export interface BrandFormData {
  brandName: string;
  selectedCategories: string[];
  selectedSubCategories: string[];
}

