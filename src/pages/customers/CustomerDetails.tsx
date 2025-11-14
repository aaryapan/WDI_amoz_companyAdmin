import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Tabs } from '@/components/ui';
import {
  CustomerProfileDetails,
  CustomerBookingHistory,
} from '@/components/customers';
import { Customer, CustomerBooking } from '@/types/customer.types';
import { ROUTES } from '@/Routes/routes';

// Demo data
const DEMO_CUSTOMER: Customer = {
  id: 'customer-1',
  name: 'Olivia Rhye',
  email: 'oliviarhye@gmail.com',
  phone: '+968 65674736',
  joinedDate: '12 July 2024',
  status: 'active',
  address: {
    addressLine1: 'lorem ipsum',
    area: 'muscat',
    city: 'muscat',
  },
  documents: [
    {
      id: 'doc-1',
      name: 'Driving License',
      type: 'driving_license',
      size: 200,
      url: '#',
      uploadedAt: '2024-01-01',
    },
    {
      id: 'doc-2',
      name: 'Oman National ID',
      type: 'national_id',
      size: 200,
      url: '#',
      uploadedAt: '2024-01-01',
    },
  ],
};

const DEMO_BOOKINGS: CustomerBooking[] = Array.from({ length: 10 }, (_, i) => ({
  id: `booking-${i + 1}`,
  bookingId: '#4656767',
  category: 'Cleaning',
  service: i % 3 === 0 ? 'Home Cleaning' : i % 3 === 1 ? 'Plumbing Repair' : 'Electrical Work',
  time: '10 am - 3 pm',
  date: '12 July 2024',
  assignedCompany: 'Acex pvt ltd',
  assignedStaff: {
    id: 'staff-1',
    name: 'Al Qadri',
  },
  status: 'completed',
}));

/**
 * CustomerDetails Page
 * Displays customer profile and booking history with tabs
 * Follows WDI Coding Standards
 */
export default function CustomerDetails() {
  const { customerId } = useParams<{ customerId: string }>();
  const navigate = useNavigate();

  // In production, fetch customer data based on customerId
  const customer = DEMO_CUSTOMER;
  const bookings = DEMO_BOOKINGS;

  const tabs = [
    {
      id: 'profile',
      label: 'Profile Details',
      content: <CustomerProfileDetails customer={customer} />,
    },
    {
      id: 'bookings',
      label: 'Booking History',
      content: (
        <CustomerBookingHistory bookings={bookings} customerId={customerId || ''} />
      ),
    },
  ];

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] mb-6">
        <span className="text-gray-600">{customer.name}</span>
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

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <Tabs tabs={tabs} defaultTab="profile" />
      </div>
    </DashboardLayout>
  );
}

