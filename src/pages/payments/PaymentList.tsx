import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { PaymentDetailsPanel } from '@/components/payments';
import { ROUTES } from '@/Routes/routes';
import { ChevronLeft, ChevronRight, ExternalLink, ChevronDown } from 'lucide-react';
import { Payment, ServiceType, PaymentType, ServiceStatus, PaymentStatus } from '@/types/payment.types';

// Demo data
const DEMO_PAYMENTS: Payment[] = Array.from({ length: 100 }, (_, i) => ({
  id: `payment-${i + 1}`,
  bookingId: '#BK-67675',
  customerName: 'Ahmed',
  amountCharged: 'OMR 150',
  dateOfTransaction: '12 March 2025',
  companyName: 'Cartex -Z',
  paymentType: ['Prepaid', 'Cash'][i % 2] as PaymentType,
  serviceStatus: ['Booked', 'In Progress', 'Completed'][i % 3] as ServiceStatus,
  paymentStatus: ['Received by Staff', 'Received by Company', 'Commission Received'][i % 3] as PaymentStatus,
}));

const SERVICE_NAMES: Record<ServiceType, string> = {
  cleaning: 'Cleaning',
  electrical: 'Electrical',
  plumbing: 'Plumbing',
  'rent-a-vehicle': 'Rent a Vehicle',
  'turf-booking': 'Turf Booking',
  'personal-driving-instructor': 'Personal Driving Instructor',
  'gas-cylinder-booking': 'Gas Cylinder Booking',
};

export default function PaymentList() {
  const navigate = useNavigate();
  const { serviceType } = useParams<{ serviceType: string }>();
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [companyNameFilter, setCompanyNameFilter] = useState('all');
  const [transactionDateFilter, setTransactionDateFilter] = useState('all');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('all');
  const [paymentTypeFilter, setPaymentTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const serviceName = SERVICE_NAMES[serviceType as ServiceType] || 'Unknown Service';

  // Filter payments
  const filteredPayments = useMemo(() => {
    return DEMO_PAYMENTS.filter((payment) => {
      if (companyNameFilter !== 'all' && payment.companyName !== companyNameFilter) return false;
      if (transactionDateFilter !== 'all' && payment.dateOfTransaction !== transactionDateFilter) return false;
      if (paymentStatusFilter !== 'all' && payment.paymentStatus !== paymentStatusFilter) return false;
      if (paymentTypeFilter !== 'all' && payment.paymentType !== paymentTypeFilter) return false;
      return true;
    });
  }, [companyNameFilter, transactionDateFilter, paymentStatusFilter, paymentTypeFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
  const paginatedPayments = filteredPayments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewDetails = (payment: Payment) => {
    setSelectedPayment(payment);
  };

  const getServiceStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-600 bg-green-50';
      case 'In Progress':
        return 'text-blue-600 bg-blue-50';
      case 'Booked':
        return 'text-yellow-600 bg-yellow-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'Commission Received':
        return 'text-green-600 bg-green-50';
      case 'Received by Company':
        return 'text-blue-600 bg-blue-50';
      case 'Received by Staff':
        return 'text-yellow-600 bg-yellow-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {/* Breadcrumb and Filters Row */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
          <nav className="text-sm text-gray-500">
            <ol className="list-none p-0 inline-flex">
              <li className="flex items-center">
                <a href="/manage-payments" className="text-primary hover:underline">
                  {serviceName}
                </a>
                <span className="mx-2">/</span>
              </li>
              <li className="flex items-center">
                <span className="text-gray-700 font-medium">Manage Payments</span>
              </li>
            </ol>
          </nav>

          <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={companyNameFilter}
              onChange={(e) => setCompanyNameFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg text-[14px] text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent cursor-pointer min-w-[180px]"
            >
              <option value="all">Company Name</option>
              <option value="Cartex -Z">Cartex -Z</option>
              <option value="Cleanex Pro">Cleanex Pro</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={transactionDateFilter}
              onChange={(e) => setTransactionDateFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg text-[14px] text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent cursor-pointer min-w-[180px]"
            >
              <option value="all">Transaction Date</option>
              <option value="12 March 2025">12 March 2025</option>
              <option value="15 March 2025">15 March 2025</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={paymentStatusFilter}
              onChange={(e) => setPaymentStatusFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg text-[14px] text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent cursor-pointer min-w-[180px]"
            >
              <option value="all">Payment Status</option>
              <option value="Received by Staff">Received by Staff</option>
              <option value="Received by Company">Received by Company</option>
              <option value="Commission Received">Commission Received</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={paymentTypeFilter}
              onChange={(e) => setPaymentTypeFilter(e.target.value)}
              className="appearance-none pl-4 pr-10 py-2.5 border border-gray-300 rounded-lg text-[14px] text-gray-700 bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent cursor-pointer min-w-[180px]"
            >
              <option value="all">Payment Type</option>
              <option value="Prepaid">Prepaid</option>
              <option value="Cash">Cash</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
          </div>

          <a href="/manage-service" className="text-primary text-sm hover:underline whitespace-nowrap ml-2">
            / Manage Service
          </a>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  SR No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Booking ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount Charged
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date of Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedPayments.map((payment, index) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.bookingId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.customerName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.amountCharged}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.dateOfTransaction}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.companyName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.paymentType}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getServiceStatusColor(
                        payment.serviceStatus
                      )}`}
                    >
                      {payment.serviceStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPaymentStatusColor(
                        payment.paymentStatus
                      )}`}
                    >
                      {payment.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleViewDetails(payment)}
                      className="text-primary hover:text-primary-dark p-2 rounded-lg hover:bg-gray-100"
                      title="View Details"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <nav
          className="flex items-center justify-between pt-4 mt-4 border-t border-gray-200"
          aria-label="Pagination"
        >
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </button>
          </div>
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.min(totalPages, 10) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1 text-sm font-medium rounded ${
                  currentPage === page
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            {totalPages > 10 && (
              <>
                <span className="text-gray-500">...</span>
                <button
                  onClick={() => setCurrentPage(totalPages - 1)}
                  className={`px-3 py-1 text-sm font-medium rounded ${
                    currentPage === totalPages - 1
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {totalPages - 1}
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  className={`px-3 py-1 text-sm font-medium rounded ${
                    currentPage === totalPages
                      ? 'bg-primary text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {totalPages}
                </button>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </nav>
      </div>

      {/* Payment Details Panel */}
      {selectedPayment && (
        <PaymentDetailsPanel
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
        />
      )}
    </DashboardLayout>
  );
}

