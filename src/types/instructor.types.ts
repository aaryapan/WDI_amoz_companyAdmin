export interface PersonalInstructor {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  phoneNumber: string;
  emailAddress: string;
  avatar?: string;
  isActive: boolean;
}

export interface InstructorDetails extends PersonalInstructor {
  languagesKnown: string[];
  accountNumber: string;
  documents: InstructorDocument[];
  vehicleDetails: VehicleDetails;
  profileSetup?: ProfileSetup;
}

export interface InstructorDocument {
  id: string;
  type: 'proof-of-bank' | 'national-id' | 'training-license';
  name: string;
  size: string;
  url?: string;
}

export interface VehicleDetails {
  carImage: string;
  carIdDocument: {
    name: string;
    size: string;
    url?: string;
  };
  transmissionType: 'Automatic' | 'Manual';
}

export interface ProfileSetup {
  bio?: string;
  experience?: string;
  certifications?: string[];
}

