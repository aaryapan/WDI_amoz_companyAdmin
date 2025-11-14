export type ServiceType =
  | 'cleaning'
  | 'electrical'
  | 'plumbing'
  | 'rent-a-vehicle'
  | 'turf-booking'
  | 'personal-driving-instructor'
  | 'gas-cylinder-booking';

export type PaymentType = 'Prepaid' | 'Cash';

export type ServiceStatus = 'Booked' | 'In Progress' | 'Completed';

export type PaymentStatus = 'Received by Staff' | 'Received by Company' | 'Commission Received';

export interface Payment {
  id: string;
  bookingId: string;
  customerName: string;
  amountCharged: string;
  dateOfTransaction: string;
  companyName: string;
  paymentType: PaymentType;
  serviceStatus: ServiceStatus;
  paymentStatus: PaymentStatus;
}

export interface PaymentDetails extends Payment {
  // Add any additional fields if needed for the details view
}

