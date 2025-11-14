import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout';
import { SendMessageModal, ReadMessageModal } from '@/components/contact';
import { ContactMessage, MessageStatus, MessagePriority } from '@/types/contact.types';
import { ROUTES } from '@/Routes/routes';
import { Search, ChevronLeft, ChevronRight, Eye, Plus } from 'lucide-react';
import { Select } from '@/components/ui';

// Demo data
const DEMO_MESSAGES: ContactMessage[] = Array.from({ length: 10 }, (_, i) => ({
  id: `message-${i + 1}`,
  messageId: `#MSG-${1000 + i}`,
  senderName: 'Sarah Johnson',
  senderEmail: 'sarah.johnson@email.com',
  subject: 'Question about product delivery',
  message: 'Hello, I would like to inquire about the delivery status of my recent order. Can you please provide an update?',
  date: '10 Jan 2024',
  status: (i % 3 === 0 ? 'unread' : i % 3 === 1 ? 'read' : 'replied') as MessageStatus,
  priority: (i % 4 === 0 ? 'urgent' : i % 4 === 1 ? 'high' : i % 4 === 2 ? 'medium' : 'low') as MessagePriority,
  phoneNumber: '+968 9123 4567',
  replies: i % 3 === 2 ? [
    {
      id: `reply-${i}-1`,
      message: 'Thank you for reaching out. Your order is currently being processed and will be delivered within 2-3 business days.',
      sender: 'admin',
      senderName: 'Admin Support',
      date: '11 Jan 2024',
      time: '10:30 AM',
    },
  ] : [],
}));

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'read', label: 'Read' },
  { value: 'replied', label: 'Replied' },
];


const SHOW_OPTIONS = [
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
];

/**
 * ManageContactUs Component
 * Main page for managing contact messages
 * Follows WDI Coding Standards
 */
export default function ManageContactUs() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(DEMO_MESSAGES);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState('10');
  const [showSendModal, setShowSendModal] = useState(false);
  const [showReadModal, setShowReadModal] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const handleViewMessage = (message: ContactMessage) => {
    setSelectedMessage(message);
    setShowReadModal(true);
    // Mark as read
    setMessages((prev) =>
      prev.map((m) =>
        m.id === message.id && m.status === 'unread'
          ? { ...m, status: 'read' as MessageStatus }
          : m
      )
    );
  };

  const handleSendMessage = (to: string, subject: string, message: string) => {
    console.log('Sending message to:', to, 'Subject:', subject, 'Message:', message);
    // In production: API call to send message
  };

  const handleReply = (messageId: string, replyText: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId
          ? {
              ...m,
              status: 'replied' as MessageStatus,
              replies: [
                ...(m.replies || []),
                {
                  id: `reply-${Date.now()}`,
                  message: replyText,
                  sender: 'admin' as const,
                  senderName: 'Admin Support',
                  date: new Date().toLocaleDateString(),
                  time: new Date().toLocaleTimeString(),
                },
              ],
            }
          : m
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'unread':
        return 'bg-red-100 text-red-700';
      case 'read':
        return 'bg-blue-100 text-blue-700';
      case 'replied':
        return 'bg-green-100 text-green-700';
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
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-gray-900">Message / Contact Us</h1>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative w-[300px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>


          {/* Status Filter */}
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            options={STATUS_OPTIONS}
            className="w-[120px]"
          />

          {/* Show */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] text-gray-600">Show</span>
            <Select
              value={itemsPerPage}
              onChange={setItemsPerPage}
              options={SHOW_OPTIONS}
              className="w-[80px]"
            />
          </div>
        </div>

        {/* Send Message Button */}
        <button
          onClick={() => setShowSendModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-[14px] font-medium hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Send Message
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  SR No.
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Sender Name
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Subject
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-[13px] font-semibold text-gray-600 uppercase tracking-wide">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {messages.map((message, index) => (
                <tr
                  key={message.id}
                  className={`hover:bg-gray-50 transition-colors ${
                    message.status === 'unread' ? 'bg-blue-50/30' : ''
                  }`}
                >
                  <td className="px-6 py-5 text-[14px] text-gray-900 font-medium">
                    {index + 1}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {message.senderName}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900 max-w-[400px] truncate">
                    {message.subject}
                  </td>
                  <td className="px-6 py-5 text-[14px] text-gray-900">
                    {message.date}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-[13px] font-medium ${getStatusColor(
                        message.status
                      )}`}
                    >
                      {message.status.charAt(0).toUpperCase() + message.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button
                      onClick={() => handleViewMessage(message)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      title="View Message"
                    >
                      <Eye className="w-5 h-5 text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-2">
            {[1, 2, 3, '...', 8, 9, 10].map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && setCurrentPage(page)}
                disabled={page === '...'}
                className={`px-3 py-1.5 text-[14px] rounded-lg transition-colors ${
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${page === '...' ? 'cursor-default hover:bg-transparent' : ''}`}
              >
                {page}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage((p) => p + 1)}
            className="flex items-center gap-2 px-4 py-2 text-[14px] text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Send Message Modal */}
      <SendMessageModal
        open={showSendModal}
        onOpenChange={setShowSendModal}
        onSend={handleSendMessage}
      />

      {/* Read Message Modal */}
      {selectedMessage && (
        <ReadMessageModal
          open={showReadModal}
          onOpenChange={setShowReadModal}
          message={selectedMessage}
          onReply={handleReply}
        />
      )}
    </DashboardLayout>
  );
}

