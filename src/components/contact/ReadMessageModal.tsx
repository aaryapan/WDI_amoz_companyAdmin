import { useState } from 'react';
import { Modal } from '@/components/ui';
import { ContactMessage } from '@/types/contact.types';
import { User } from 'lucide-react';

interface ReadMessageModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  message: ContactMessage | null;
  onReply: (messageId: string, replyText: string) => void;
}

/**
 * ReadMessageModal Component
 * Modal for reading messages and viewing/sending replies
 * Follows WDI Coding Standards
 */
export const ReadMessageModal: React.FC<ReadMessageModalProps> = ({
  open,
  onOpenChange,
  message,
  onReply,
}) => {
  const [replyText, setReplyText] = useState('');

  if (!message) return null;

  const handleSendReply = () => {
    if (replyText.trim()) {
      onReply(message.id, replyText);
      setReplyText('');
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title=""
      showCloseButton={false}
      className="max-w-[600px]"
    >
      <div className="space-y-5">
        {/* Message Header */}
        <div className="text-center pb-4 border-b border-gray-200">
          <h3 className="text-[20px] font-semibold text-gray-900 mb-2">
            Message from {message.senderName}
          </h3>
          <p className="text-[14px] text-gray-600">{message.senderEmail}</p>
        </div>

        {/* Subject */}
        <div>
          <h4 className="text-[14px] font-semibold text-gray-700 mb-2">Subject</h4>
          <p className="text-[16px] text-gray-900">{message.subject}</p>
        </div>

        {/* Message */}
        <div>
          <h4 className="text-[14px] font-semibold text-gray-700 mb-2">Message</h4>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-5">
            <p className="text-[14px] text-gray-700 leading-relaxed whitespace-pre-wrap">
              {message.message}
            </p>
          </div>
        </div>

        {/* Replies Thread */}
        {message.replies && message.replies.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-[16px] font-semibold text-gray-900">Replies</h4>
            {message.replies.map((reply) => (
              <div
                key={reply.id}
                className={`rounded-lg p-4 ${
                  reply.sender === 'admin'
                    ? 'bg-primary-light ml-8'
                    : 'bg-gray-50 mr-8'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="text-[14px] font-medium text-gray-900">
                    {reply.senderName}
                  </span>
                  <span className="text-[12px] text-gray-500">
                    {reply.date} at {reply.time}
                  </span>
                </div>
                <p className="text-[14px] text-gray-700 leading-relaxed">
                  {reply.message}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Reply Form */}
        <div className="pt-4 border-t border-gray-200">
          <h4 className="text-[16px] font-semibold text-gray-900 mb-3">
            Send Reply
          </h4>
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none mb-3"
            placeholder="Type your reply here..."
          />
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenChange(false)}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleSendReply}
              disabled={!replyText.trim()}
              className="flex-1 px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send Reply
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

