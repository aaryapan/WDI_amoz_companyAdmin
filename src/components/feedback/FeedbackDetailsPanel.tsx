import { useState } from 'react';
import { Feedback } from '@/types/feedback.types';
import { X, User, Mail, Phone, Calendar, Star } from 'lucide-react';

interface FeedbackDetailsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  feedback: Feedback | null;
  onRespond?: (feedbackId: string, response: string) => void;
}

/**
 * FeedbackDetailsPanel Component
 * Slide-out panel showing feedback details and response form
 * Follows WDI Coding Standards
 */
export const FeedbackDetailsPanel: React.FC<FeedbackDetailsPanelProps> = ({
  isOpen,
  onClose,
  feedback,
  onRespond,
}) => {
  const [response, setResponse] = useState('');

  if (!feedback) return null;

  const handleRespond = () => {
    if (response.trim() && onRespond) {
      onRespond(feedback.id, response);
      setResponse('');
      onClose();
    }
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slide-out Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-[600px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-[20px] font-semibold text-gray-900 mb-2">
                Feedback {feedback.feedbackId}
              </h2>
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${getStatusColor(
                    feedback.status
                  )}`}
                >
                  {feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}
                </span>
                <div className="flex items-center gap-1">
                  {renderStars(feedback.rating)}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Customer Information Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Customer Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Customer Name</p>
                    <p className="text-[14px] text-gray-900">{feedback.customerName}</p>
                  </div>
                </div>

                {feedback.email && (
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Email</p>
                      <p className="text-[14px] text-gray-900">{feedback.email}</p>
                    </div>
                  </div>
                )}

                {feedback.phoneNumber && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    <div>
                      <p className="text-[12px] text-gray-600">Phone Number</p>
                      <p className="text-[14px] text-gray-900">{feedback.phoneNumber}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Feedback Details Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
              <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                Feedback Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
                  <div>
                    <p className="text-[12px] text-gray-600">Date Submitted</p>
                    <p className="text-[14px] text-gray-900">{feedback.date}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[12px] text-gray-600 mb-1">Category</p>
                  <p className="text-[14px] text-gray-900">{feedback.category}</p>
                </div>

                <div>
                  <p className="text-[12px] text-gray-600 mb-1">Subject</p>
                  <p className="text-[14px] text-gray-900 font-medium">{feedback.subject}</p>
                </div>

                <div>
                  <p className="text-[12px] text-gray-600 mb-2">Message</p>
                  <p className="text-[14px] text-gray-700 leading-relaxed">
                    {feedback.message}
                  </p>
                </div>
              </div>
            </div>

            {/* Previous Response Card (if exists) */}
            {feedback.response && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                  Your Response
                </h3>
                <p className="text-[14px] text-gray-700 leading-relaxed mb-3">
                  {feedback.response}
                </p>
                {feedback.respondedBy && (
                  <div className="text-[12px] text-gray-600">
                    Responded by {feedback.respondedBy} on {feedback.respondedDate}
                  </div>
                )}
              </div>
            )}

            {/* Response Form */}
            {!feedback.response && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
                <h3 className="text-[16px] font-semibold text-gray-900 mb-4">
                  Send Response
                </h3>
                <textarea
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none mb-4"
                  placeholder="Type your response here..."
                />
                <button
                  onClick={handleRespond}
                  disabled={!response.trim()}
                  className="w-full px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Send Response
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

