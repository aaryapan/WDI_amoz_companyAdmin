import { Modal } from '@/components/ui';
import { BadgeCheck } from 'lucide-react';

interface AssignConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

/**
 * AssignConfirmationModal Component
 * Confirmation dialog for assigning booking to provider
 * Follows WDI Coding Standards
 */
export const AssignConfirmationModal: React.FC<AssignConfirmationModalProps> = ({
  open,
  onOpenChange,
  onConfirm,
}) => {
  return (
    <Modal open={open} onOpenChange={onOpenChange} showCloseButton={false}>
      <div className="flex flex-col items-center py-6">
        {/* Icon */}
        <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mb-6">
          <BadgeCheck className="w-10 h-10 text-primary" />
        </div>

        {/* Message */}
        <h3 className="text-[20px] font-semibold text-gray-900 mb-8 text-center">
          Are you sure you want to assign to provider?
        </h3>

        {/* Actions */}
        <div className="flex items-center gap-4 w-full">
          <button
            onClick={() => onOpenChange(false)}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
          >
            Assign
          </button>
        </div>
      </div>
    </Modal>
  );
};

