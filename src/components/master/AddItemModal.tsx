import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui';
import { X } from 'lucide-react';

interface AddItemModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (value: string) => void;
  title: string;
  maxLength?: number;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({
  open,
  onOpenChange,
  onSubmit,
  title,
  maxLength = 50,
}) => {
  const [value, setValue] = useState('');

  useEffect(() => {
    if (!open) {
      setValue('');
    }
  }, [open]);

  const handleSubmit = () => {
    if (value.trim()) {
      onSubmit(value.trim());
      setValue('');
      onOpenChange(false);
    }
  };

  return (
    <Modal open={open} onOpenChange={onOpenChange} title="">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <button
            onClick={() => onOpenChange(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            title="Close"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <div className="mb-4">
          <textarea
            value={value}
            onChange={(e) => {
              if (e.target.value.length <= maxLength) {
                setValue(e.target.value);
              }
            }}
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg text-[14px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-cyan-50 resize-none"
            placeholder="Enter value..."
          />
          <div className="flex justify-end mt-2">
            <span className="text-sm text-gray-500">
              {value.length}/{maxLength}
            </span>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full px-6 py-3 bg-primary text-white rounded-lg text-[16px] font-medium hover:bg-primary-dark transition-colors"
        >
          Submit
        </button>
      </div>
    </Modal>
  );
};

