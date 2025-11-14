/**
 * Booking Types and Interfaces
 * Following WDI Coding Standards
 */

export interface Booking {
  id: string;
  bookingId: string;
  customer: {
    id: string;
    name: string;
    avatar?: string;
  };
  category: string;
  date: string;
  time: string;
  address: string;
  assignStatus: 'pending' | 'assigned';
  acceptanceStatus: 'pending' | 'accepted' | 'completed' | 'rejected';
  provider?: {
    id: string;
    name: string;
    avatar?: string;
  };
  phoneNumber?: string;
  email?: string;
  notes?: string;
  amount?: number;
  currency?: string;
}

export interface Provider {
  id: string;
  name: string;
  avatar?: string;
}
