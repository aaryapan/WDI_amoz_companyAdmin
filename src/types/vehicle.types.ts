export interface RentalCompany {
  id: string;
  companyName: string;
  phoneNumber: string;
  emailAddress: string;
  numberOfVehicles: number;
  accountNumber: string;
  approvalStatus: 'approved' | 'pending' | 'disapproved';
}

export interface RentalCompanyDetails extends RentalCompany {
  operatingLocations: string[];
  bankDocuments: VehicleDocument[];
  certificates: VehicleDocument[];
  workingDays: string;
  workingHours: string;
  vehicles: Vehicle[];
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  transmissionType: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  seatingCapacity: number;
  color: string;
  registrationNumber: string;
  image?: string;
  pricePerDay: number;
  isAvailable: boolean;
}

export interface VehicleDocument {
  id: string;
  name: string;
  size: string;
  url?: string;
}

