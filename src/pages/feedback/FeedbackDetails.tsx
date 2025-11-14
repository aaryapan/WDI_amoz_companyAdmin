import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { Feedback } from '@/types/feedback.types';
import { ROUTES } from '@/Routes/routes';
import { Star, User, Mail, Phone, Calendar } from 'lucide-react';

// Demo data getter
const getDemoFeedback = (feedbackId: string): Feedback => {
  return {
    id: feedbackId,
    feedbackId: '#FB-1001',
    customerName: 'John Doe',
    category: 'Product',
    rating: 5,
    subject: 'Great experience with the service',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. The service was excellent and the staff was very professional. I would highly recommend this to others.',
    date: '10 Jan 2024',
    status: 'pending',
    email: 'john.doe@email.com',
    phoneNumber: '+968 9123 4567',
  };
};

/**
 * FeedbackDetails Component
 * Full page showing feedback details with response form
 * Follows WDI Coding Standards
 */
export default function FeedbackDetails() {
  const navigate = useNavigate();
  const { serviceType, feedbackId } = useParams();
  const [response, setResponse] = useState('');

  if (!feedbackId) {
    return <p>Feedback not found.</p>;
  }

  const feedback = getDemoFeedback(feedbackId);

  const handleSendResponse = () => {
    if (response.trim()) {
      console.log('Sending response:', response);
      // In production: API call to send response
      navigate(-1);
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'reviewed':
        return 'bg-blue-100 text-blue-700';
      case 'resolved':
        return 'bg-green-100 text-green-700';
      case 'closed':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout
      onNotificationClick={() => {}}
      onViewProfile={() => {}}
      onLogout={() => navigate(ROUTES.LOGIN)}
      hasUnreadNotifications={false}
    >
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[14px] mb-4">
        <button
          onClick={() => navigate(`/feedback/${serviceType}`)}
          className="text-gray-600 hover:underline"
        >
          Manage feedback
        </button>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Feedback details</span>
        <span className="text-gray-400 ml-auto">/</span>
        <button
          onClick={() => navigate('/customers')}
          className="text-primary hover:underline"
        >
          Manage customers
        </button>
      </div>

      {/* Page Content */}
      <div className="bg-white rounded-lg p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-[24px] font-semibold text-gray-900 mb-3">
              Feedback {feedback.feedbackId}
            </h1>
            <div className="flex items-center gap-4">
              <span
                className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${getStatusColor(
                  feedback.status
                )}`}
              >
                {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
              </span>
              {renderStars(feedback.rating)}
            </div>
          </div>
        </div>

        {/* Customer Information */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-[18px] font-semibold text-gray-900 mb-4">
            Customer Information
          </h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-500 flex-shrink-0" />
              <div>
                <p className="text-[12px] text-gray-600 mb-1">Customer Name</p>
                <p className="text-[14px] font-medium text-gray-900">{feedback.customerName}</p>
              </div>
            </div>

            {feedback.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gray-500 flex-shrink-0" />
                <div>
                  <p className="text-[12px] text-gray-600 mb-1">Email</p>
                  <p className="text-[14px] font-medium text-gray-900">{feedback.email}</p>
                </div>
              </div>
            )}

            {feedback.phoneNumber && (
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-500 flex-shrink-0" />
                <div>
                  <p className="text-[12px] text-gray-600 mb-1">Phone Number</p>
                  <p className="text-[14px] font-medium text-gray-900">{feedback.phoneNumber}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Feedback Details */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-6">
          <h3 className="text-[18px] font-semibold text-gray-900 mb-4">
            Feedback Details
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <p className="text-[12px] text-gray-600 mb-1">Date Submitted</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <p className="text-[14px] font-medium text-gray-900">{feedback.date}</p>
                </div>
              </div>

              <div>
                <p className="text-[12px] text-gray-600 mb-1">Category</p>
                <p className="text-[14px] font-medium text-gray-900">{feedback.category}</p>
              </div>
            </div>

            <div>
              <p className="text-[12px] text-gray-600 mb-2">Subject</p>
              <p className="text-[16px] font-semibold text-gray-900">{feedback.subject}</p>
            </div>

            <div>
              <p className="text-[12px] text-gray-600 mb-2">Message</p>
              <p className="text-[14px] text-gray-700 leading-relaxed">
                {feedback.message}
              </p>
            </div>
          </div>
        </div>

        {/* Response Form */}
        {!feedback.response && (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-[18px] font-semibold text-gray-900 mb-4">
              Send Response
            </h3>
            <textarea
              value={response}
              onChange={(e) => setResponse(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none mb-4"
              placeholder="Type your response here..."
            />
            <div className="flex items-center justify-end gap-4">
              <button
                onClick={() => navigate(-1)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSendResponse}
                disabled={!response.trim()}
                className="px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Response
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

