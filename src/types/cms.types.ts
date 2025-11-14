/**
 * CMS Types and Interfaces
 * Following WDI Coding Standards
 */

export interface FAQ {
  id: string;
  title: string;
  answer: string;
  isActive: boolean;
  createdDate: string;
  lastUpdated: string;
}

export interface ContentPage {
  id: string;
  type: 'user-agreement' | 'privacy-policy' | 'terms-condition' | 'cancellation-policy';
  title: string;
  description: string;
  lastUpdated: string;
  updatedBy: string;
}

export interface Banner {
  id: string;
  type: 'service' | 'product';
  category: string;
  subCategory: string;
  image: string;
  isActive: boolean;
  createdDate: string;
  lastUpdated: string;
}

export interface QRDownload {
  id: string;
  name: string;
  vendorId: string;
  qrCode: string;
  emailId: string;
  downloads: number;
  location: string;
  createdDate: string;
}

export type CMSSection = 
  | 'faqs'
  | 'user-agreement'
  | 'cancellation-policy'
  | 'privacy-policy'
  | 'terms-condition'
  | 'banners'
  | 'qr-downloads';

