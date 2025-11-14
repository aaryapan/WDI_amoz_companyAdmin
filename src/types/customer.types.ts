/**
 * Customer Types and Interfaces
 * Following WDI Coding Standards
 */

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  joinedDate: string;
  status: 'active' | 'inactive';
  address?: CustomerAddress;
  documents?: CustomerDocument[];
}

export interface CustomerAddress {
  addressLine1: string;
  addressLine2?: string;
  area: string;
  city: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export interface CustomerDocument {
  id: string;
  name: string;
  type: 'driving_license' | 'national_id' | 'other';
  size: number; // in KB
  url: string;
  uploadedAt: string;
}

export interface CustomerBooking {
  id: string;
  bookingId: string;
  category: string;
  service: string;
  time: string;
  date: string;
  assignedCompany: string;
  assignedStaff: {
    id: string;
    name: string;
    avatar?: string;
  };
  status: 'completed' | 'pending' | 'cancelled' | 'in-progress';
}

export interface BookingDetails extends CustomerBooking {
  services: BookingService[];
  companyDetails: {
    name: string;
    id: string;
  };
  staffDetails: {
    id: string;
    name: string;
    avatar?: string;
    bio?: string;
  };
  rating?: BookingRating;
  payment?: BookingPayment;
}

export interface BookingService {
  id: string;
  name: string;
  description: string;
  quantity: number;
  price: number;
  currency: string;
}

export interface BookingRating {
  rating: number; // 1-5
  date: string;
  reviewer: string;
  reviewText: string;
  category: string;
  service: string;
  time: string;
}

export interface BookingPayment {
  mode: string;
  status: 'paid' | 'pending' | 'failed' | 'refunded';
  amount: number;
  currency: string;
  transactionId?: string;
  paidAt?: string;
}

