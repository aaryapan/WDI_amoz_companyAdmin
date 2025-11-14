export type ServiceType =
  | 'cleaning'
  | 'electrical'
  | 'plumbing'
  | 'rent-a-vehicle'
  | 'turf-booking'
  | 'personal-driving-instructor'
  | 'gas-cylinder-booking';

export type ApprovalStatus = 'approved' | 'pending' | 'disapproved';

export interface Company {
  id: string;
  companyName: string;
  serviceName: string;
  serviceType: ServiceType;
  phoneNumber: string;
  emailAddress: string;
  numberOfStaff: number;
  accountNumber: string;
  approvalStatus: ApprovalStatus;
}

export interface CompanyDetails extends Company {
  serviceCategory: string;
  operatingLocations: string[];
  bankDocuments: Document[];
  certificates: Document[];
  workingDays: string;
  workingHours: string;
}

export interface Document {
  id: string;
  name: string;
  size: string;
  url?: string;
}

export interface Staff {
  id: string;
  companyName: string;
  name: string;
  emailAddress: string;
  phoneNumber: string;
  experience: string;
  rating: number;
  avatar?: string;
  isActive: boolean;
}

export interface StaffDetails extends Staff {
  serviceCategories: string[];
  documents: Document[];
}

export interface ServiceLog {
  id: string;
  bookingId: string;
  customerName: string;
  category: string;
  serviceDate: string;
  rating: number;
  feedback: string;
}

