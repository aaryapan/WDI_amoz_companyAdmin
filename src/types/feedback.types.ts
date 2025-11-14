/**
 * Feedback Types and Interfaces
 * Following WDI Coding Standards
 */

export type FeedbackCategory = 'Product' | 'Service' | 'App' | 'Support' | 'Other';

export type FeedbackStatus = 'pending' | 'reviewed' | 'resolved' | 'closed';

export type FeedbackRating = 1 | 2 | 3 | 4 | 5;

export interface Feedback {
  id: string;
  feedbackId: string;
  customerName: string;
  customerAvatar?: string;
  category: FeedbackCategory;
  rating: FeedbackRating;
  subject: string;
  message: string;
  date: string;
  status: FeedbackStatus;
  email?: string;
  phoneNumber?: string;
  response?: string;
  respondedBy?: string;
  respondedDate?: string;
}

