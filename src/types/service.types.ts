/**
 * Service Types and Interfaces
 * Following WDI Coding Standards
 */

import React from 'react';

export type ServiceType = 
  | 'cleaning' 
  | 'electrical' 
  | 'plumbing' 
  | 'rent-a-vehicle' 
  | 'turf-booking' 
  | 'personal-driving-instructor' 
  | 'gas-cylinder-booking';

export interface ServiceCategory {
  id: string;
  type: ServiceType;
  name: string;
  icon: React.ReactNode;
  route: string;
}

export interface Service {
  id: string;
  serviceType: ServiceType;
  serviceCategory: string;
  serviceDetails: string;
  price: number;
  currency: string;
  image: string;
  rating: number;
  totalReviews: number;
  category: string; // e.g., "Residential"
  createdDate: string;
  lastUpdated: string;
  description: string;
  status: 'active' | 'inactive';
  ratingDistribution?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  reviews?: ServiceReview[];
}

export interface ServiceReview {
  id: string;
  serviceId: string;
  rating: number;
  reviewer: string;
  reviewText: string;
  date: string;
}

export interface ServiceFormData {
  serviceCategory: string;
  serviceDetails: string;
  price: string;
  description: string;
  image: File | string | null;
}

