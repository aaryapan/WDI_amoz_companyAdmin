import React from 'react';
import { Modal, Button } from '@/components/ui';

interface LogoutConfirmationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

/**
 * LogoutConfirmationModal Component
 * Confirmation modal before logging out
 * Follows WDI Coding Standards
 */
export const LogoutConfirmationModal: React.FC<LogoutConfirmationModalProps> = ({
  open,
  onOpenChange,
  onConfirm,
}) => {
  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Confirm Logout"
      description="Are you sure you want to log out?"
      showCloseButton
    >
      <div className="flex gap-4 w-full">
        <Button
          variant="secondary"
          onClick={() => onOpenChange(false)}
          fullWidth
        >
          Cancel
        </Button>
        <Button
          onClick={handleConfirm}
          fullWidth
        >
          Log Out
        </Button>
      </div>
    </Modal>
  );
};

