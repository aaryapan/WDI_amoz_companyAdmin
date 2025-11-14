/**
 * Subadmin Types and Interfaces
 * Following WDI Coding Standards
 */

export type SubadminAccess = 'Manage User' | 'Full Access' | 'Limited Access' | 'View Only';

export type SubadminGender = 'Male' | 'Female' | 'Other';

export interface Subadmin {
  id: string;
  adminId: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: SubadminGender;
  access: SubadminAccess;
  accessCount?: number;
  phoneNumber?: string;
  address?: string;
  dateAdded?: string;
  status?: 'active' | 'inactive';
  avatar?: string;
}

