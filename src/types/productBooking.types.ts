/**
 * Product Booking Types and Interfaces
 * Following WDI Coding Standards
 */

export type ProductBookingStatus = 
  | 'pending'
  | 'packed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface ProductBooking {
  id: string;
  bookingId: string;
  productName: string;
  purchaseType: string;
  category: string;
  subCategory: string;
  customerName: string;
  customerAvatar?: string;
  status: ProductBookingStatus;
  deliveryDate?: string;
  productImage?: string;
  quantity?: number;
  price?: number;
  currency?: string;
  orderDate?: string;
  address?: string;
  phoneNumber?: string;
  email?: string;
  notes?: string;
}

