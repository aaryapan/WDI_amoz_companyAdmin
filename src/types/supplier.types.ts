/**
 * Supplier Types and Interfaces
 * Following WDI Coding Standards
 */

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  avatar?: string;
  products: SupplierProduct[];
  status: 'active' | 'inactive';
  createdAt?: string;
}

export interface SupplierProduct {
  id: string;
  name: string;
  image: string;
  category?: string;
  subCategory?: string;
}

export interface SupplierFormData {
  supplierName: string;
  emailAddress: string;
  phoneNumber: string;
  location: string;
  alternatePhone?: string;
}

