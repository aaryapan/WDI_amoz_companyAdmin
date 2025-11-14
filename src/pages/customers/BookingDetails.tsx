import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { BookingDetailsView } from '@/components/customers';
import { BookingDetails as BookingDetailsType } from '@/types/customer.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_BOOKING: BookingDetailsType = {
  id: 'booking-1',
  bookingId: '#4656767',
  category: 'Cleaning',
  service: 'Home Cleaning',
  time: '10 am - 12 pm',
  date: '12 July 2025',
  assignedCompany: 'Acex pvt ltd',
  assignedStaff: {
    id: 'staff-1',
    name: 'Salim Al-Maamari',
    avatar: '',
    bio: 'Lorem ipsum',
  },
  status: 'completed',
  services: [
    {
      id: 'service-1',
      name: 'Full House > 1 BHK Furnished Bungalow | 300 OMR',
      description: '',
      quantity: 1,
      price: 300,
      currency: 'OMR',
    },
    {
      id: 'service-2',
      name: 'Bathroom | 300 OMR',
      description: '',
      quantity: 2,
      price: 300,
      currency: 'OMR',
    },
  ],
  companyDetails: {
    name: 'Acex pvt ltd',
    id: 'company-1',
  },
  staffDetails: {
    id: 'staff-1',
    name: 'Salim Al-Maamari',
    avatar: '',
    bio: 'Lorem ipsum',
  },
  rating: {
    rating: 4.5,
    date: '11 April 2025',
    reviewer: 'Salim Al-Maamari',
    reviewText:
      'Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Ut Et Massa Mi. Aliquam In Hendrerit Urna. Pellentesque Sit Amet Sapien Fringilla, Mattis Ligula Consectetur, Ultrices Mauris.',
    category: 'Cleaning',
    service: 'Home Cleaning',
    time: '10 am - 12 pm',
  },
  payment: {
    mode: '-',
    status: 'paid',
    amount: 0,
    currency: 'OMR',
  },
};

/**
 * BookingDetails Page
 * Displays detailed information about a booking
 * Follows WDI Coding Standards
 */
export default function BookingDetails() {
  const { customerId, bookingId } = useParams<{ customerId: string; bookingId: string }>();
  const navigate = useNavigate();

  // In production, fetch booking data based on bookingId
  const booking = DEMO_BOOKING;

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] mb-6">
        <span className="text-gray-600">Booking history details</span>
        <span className="text-gray-400">/</span>
        <button
          onClick={() => navigate(`/customers/${customerId}`)}
          className="text-primary hover:underline"
        >
          Olivia rhye
        </button>
        <span className="text-gray-400">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage Customers
        </button>
      </div>

      {/* Page Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[31px] font-semibold text-gray-900">Manage Customers</h1>
      </div>

      {/* Booking Details */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <BookingDetailsView booking={booking} />
      </div>
    </DashboardLayout>
  );
}

