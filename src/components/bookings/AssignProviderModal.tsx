import { useState } from 'react';
import { Modal } from '@/components/ui';
import { Provider } from '@/types/booking.types';

interface AssignProviderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAssign: (providerId: string) => void;
  providers: Provider[];
}

/**
 * AssignProviderModal Component
 * Modal to select a provider for booking assignment
 * Follows WDI Coding Standards
 */
export const AssignProviderModal: React.FC<AssignProviderModalProps> = ({
  open,
  onOpenChange,
  onAssign,
  providers,
}) => {
  const [selectedProviderId, setSelectedProviderId] = useState<string>('');

  const handleAssign = () => {
    if (selectedProviderId) {
      onAssign(selectedProviderId);
      setSelectedProviderId('');
    }
  };

  const handleClose = () => {
    setSelectedProviderId('');
    onOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={handleClose} title="Assign to provider">
      <div className="py-4">
        {/* Provider List */}
        <div className="space-y-3 mb-8 max-h-[400px] overflow-y-auto">
          {providers.map((provider) => (
            <label
              key={provider.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={selectedProviderId === provider.id}
                onChange={() => setSelectedProviderId(provider.id)}
                className="w-5 h-5 text-primary border-2 border-primary rounded focus:ring-2 focus:ring-primary focus:ring-offset-0"
              />
              <span className="text-[16px] text-gray-900">{provider.name}</span>
            </label>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg text-[16px] font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAssign}
            disabled={!selectedProviderId}
            className="flex-1 px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Assign
          </button>
        </div>
      </div>
    </Modal>
  );
};

