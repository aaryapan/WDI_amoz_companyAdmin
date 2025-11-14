/**
 * Product Types and Interfaces
 * Following WDI Coding Standards
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  currency: string;
  image: string;
  dateAdded: string;
  rating: number;
  totalReviews: number;
  stock: number;
  threshold: number;
  description?: string;
  brand?: string;
  supplier?: string;
  service?: ProductService;
  isReturnable: boolean;
  isExchangeable: boolean;
  status: 'active' | 'inactive';
}

export interface ProductService {
  serviceName: string;
  deliveryCost: number;
  deliveryTime: string;
  currency: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  rating: number;
  reviewer: string;
  reviewText: string;
  date: string;
}

export interface ProductRatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  subCategories: ProductSubCategory[];
}

export interface ProductSubCategory {
  id: string;
  name: string;
  categoryId: string;
}

export interface Brand {
  id: string;
  name: string;
}

export interface Supplier {
  id: string;
  name: string;
}

export interface ProductFormData {
  name: string;
  category: string;
  subCategory: string;
  price: string;
  stock: string;
  threshold: string;
  description: string;
  brand: string;
  supplier: string;
  serviceName: string;
  deliveryCost: string;
  deliveryTime: string;
  isReturnable: boolean;
  isExchangeable: boolean;
  image: File | string | null;
}

