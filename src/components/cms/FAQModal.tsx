import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui';
import { FAQ } from '@/types/cms.types';

interface FAQModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (faq: FAQ) => void;
  faq?: FAQ | null;
}

/**
 * FAQModal Component
 * Modal for adding/editing FAQ questions and answers
 * Follows WDI Coding Standards
 */
export const FAQModal: React.FC<FAQModalProps> = ({
  open,
  onOpenChange,
  onSave,
  faq,
}) => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  useEffect(() => {
    if (faq) {
      setQuestion(faq.title);
      setAnswer(faq.answer);
    } else {
      setQuestion('');
      setAnswer('');
    }
  }, [faq, open]);

  const handleSave = () => {
    if (question.trim() && answer.trim()) {
      const savedFAQ: FAQ = {
        id: faq?.id || `faq-${Date.now()}`,
        title: question,
        answer: answer,
        isActive: faq?.isActive !== undefined ? faq.isActive : true, // Default to active for new FAQs
        createdDate: faq?.createdDate || new Date().toLocaleDateString(),
        lastUpdated: new Date().toLocaleDateString(),
      };
      onSave(savedFAQ);
      setQuestion('');
      setAnswer('');
      onOpenChange(false);
    }
  };

  const handleClose = () => {
    setQuestion('');
    setAnswer('');
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={handleClose}
      showCloseButton={true}
      className="max-w-[700px]"
    >
      <div className="space-y-6">
        {/* Question */}
        <div>
          <label className="block text-[14px] font-medium text-gray-900 mb-3">
            Question
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Enter question here..."
          />
        </div>

        {/* Answer */}
        <div>
          <label className="block text-[14px] font-medium text-gray-900 mb-3">
            Answer
          </label>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            rows={6}
            className="w-full px-4 py-3 bg-cyan-50 border border-cyan-200 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            placeholder="Enter answer here..."
          />
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            disabled={!question.trim() || !answer.trim()}
            className="px-8 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
};

