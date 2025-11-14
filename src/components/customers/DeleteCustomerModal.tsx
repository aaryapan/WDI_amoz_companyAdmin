import React, { useState } from 'react';
import { Modal, Button } from '@/components/ui';
import { Trash2 } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';

interface DeleteCustomerModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customerName?: string;
  onConfirm: (reason: string) => void;
}

/**
 * DeleteCustomerModal Component
 * Modal for confirming customer deletion with reason
 * Follows WDI Coding Standards
 */
export const DeleteCustomerModal: React.FC<DeleteCustomerModalProps> = ({
  open,
  onOpenChange,
  customerName = 'customer',
  onConfirm,
}) => {
  const { showNotification } = useApp();
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!reason.trim()) {
      showNotification('error', 'Please provide a reason for deletion');
      return;
    }

    setIsSubmitting(true);
    try {
      // Demo mode: Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      onConfirm(reason);
      showNotification('success', `Customer deleted successfully`);
      onOpenChange(false);
      setReason('');
    } catch (error) {
      showNotification('error', 'Failed to delete customer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setReason('');
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} showCloseButton={false}>
      <div className="flex flex-col gap-10 w-full max-w-[485px]">
        {/* Icon */}
        <div className="relative w-[91px] h-[91px]">
          <div className="absolute inset-0 rounded-full bg-red-100 opacity-30"></div>
          <div className="absolute inset-[12px] rounded-full bg-red-100 opacity-50"></div>
          <div className="absolute inset-[11px] bg-red-50 rounded-full flex items-center justify-center">
            <Trash2 className="w-[34px] h-[34px] text-accent" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[24px] font-medium text-font-500">
          Are you sure you want to delete {customerName}?
        </h2>

        {/* Reason Input */}
        <div className="flex flex-col gap-[10px] w-full">
          <label className="capitalize text-label font-normal text-font-secondary">
            Type your reason
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter reason"
            className="w-full h-[136px] bg-primary-light px-4 py-3 rounded-input font-normal text-[16px] text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary resize-none border border-transparent"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-7 w-full">
          <Button
            variant="secondary"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="flex-1 bg-[#e6e6e6] text-[#727272] hover:bg-[#d6d6d6]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            isLoading={isSubmitting}
            disabled={!reason.trim()}
            className="flex-1"
          >
            Submit
          </Button>
        </div>
      </div>
    </Modal>
  );
};

