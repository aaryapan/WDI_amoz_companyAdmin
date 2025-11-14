import { useState } from 'react';
import { Modal } from '@/components/ui';
import { Calendar } from 'lucide-react';

interface AddDeliveryDateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (date: string) => void;
  currentDate?: string;
}

/**
 * AddDeliveryDateModal Component
 * Modal for adding/updating delivery date for product bookings
 * Follows WDI Coding Standards
 */
export const AddDeliveryDateModal: React.FC<AddDeliveryDateModalProps> = ({
  open,
  onOpenChange,
  onSave,
  currentDate = '',
}) => {
  const [date, setDate] = useState(currentDate);

  const handleSave = () => {
    if (date) {
      onSave(date);
      onOpenChange(false);
    }
  };

  const handleCancel = () => {
    setDate(currentDate);
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Add Delivery Date"
      showCloseButton={false}
      className="max-w-[580px]"
    >
      <div className="space-y-6">
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-3">
            Add Date
          </label>
          <div className="relative">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="12/12/2020"
            />
            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handleCancel}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!date}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save
          </button>
        </div>
      </div>
    </Modal>
  );
};

