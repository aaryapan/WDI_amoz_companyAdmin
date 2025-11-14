export type ApprovalStatus = 'approved' | 'pending' | 'disapproved';

export interface TurfPricing {
  id: string;
  turfName: string;
  turfImage: string;
  capacity: string;
  size: string;
  type: string;
  location: string;
  priceWeekdays: string;
  priceWeekends: string;
  approvalStatus: ApprovalStatus;
}

export interface TurfDetails extends TurfPricing {
  approvedBy: string;
  approvedOn: string;
}

export interface RentalPackage {
  duration: string;
  price: string;
}

export interface VehiclePricing {
  id: string;
  brandName: string;
  variant: string;
  year: number;
  vehicleId: string;
  carType: string;
  approvalStatus: ApprovalStatus;
}

export interface VehicleDetails extends VehiclePricing {
  carImage: string;
  transmissionType: string;
  fuelType: string;
  seatingCapacity: number;
  registrationCard: {
    name: string;
    url?: string;
  };
  rentalPackages: {
    hourly: RentalPackage[];
    overnight: RentalPackage[];
  };
  pickupLocation: string;
  availability: {
    workingDays: string;
    workingHours: string;
  };
  approvedBy: string;
  approvedOn: string;
}

export interface YachtPricing {
  id: string;
  title: string;
  year: number;
  vehicleId: string;
  passengerCapacity: number;
  approvalStatus: ApprovalStatus;
}

export interface YachtDetails extends YachtPricing {
  yachtImage: string;
  registrationCard: {
    name: string;
    url?: string;
  };
  rentalPackages: {
    hourly: RentalPackage[];
    overnight: RentalPackage[];
  };
  pickupLocation: string;
  availability: {
    workingDays: string;
    workingHours: string;
  };
  approvedBy: string;
  approvedOn: string;
}

export interface JetSkiPricing {
  id: string;
  title: string;
  year: number;
  vehicleId: string;
  passengerCapacity: number;
  approvalStatus: ApprovalStatus;
}

