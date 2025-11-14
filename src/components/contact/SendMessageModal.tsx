import { useState } from 'react';
import { Modal } from '@/components/ui';

interface SendMessageModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSend: (to: string, subject: string, message: string) => void;
  recipientEmail?: string;
}

/**
 * SendMessageModal Component
 * Modal for composing and sending messages
 * Follows WDI Coding Standards
 */
export const SendMessageModal: React.FC<SendMessageModalProps> = ({
  open,
  onOpenChange,
  onSend,
  recipientEmail = '',
}) => {
  const [to, setTo] = useState(recipientEmail);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (to && subject && message) {
      onSend(to, subject, message);
      // Reset form
      setTo('');
      setSubject('');
      setMessage('');
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    setTo(recipientEmail);
    setSubject('');
    setMessage('');
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Send Message"
      className="max-w-[600px]"
    >
      <div className="space-y-5">
        {/* To Field */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            To
          </label>
          <input
            type="email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter recipient email"
          />
        </div>

        {/* Subject Field */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Subject
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter subject"
          />
        </div>

        {/* Message Field */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Message
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Type your message here..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-2">
          <button
            onClick={handleCancel}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={!to || !subject || !message}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </div>
      </div>
    </Modal>
  );
};

