import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import * as SelectRadix from '@radix-ui/react-select';

interface Option {
  value: string;
  label: string;
}

interface CategoryTagSelectProps {
  label: string;
  options: Option[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}

/**
 * CategoryTagSelect Component
 * Multi-select dropdown with removable tags
 * Follows WDI Coding Standards
 */
export const CategoryTagSelect: React.FC<CategoryTagSelectProps> = ({
  label,
  options,
  selectedValues,
  onChange,
  placeholder = 'Select options',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: string) => {
    if (!selectedValues.includes(value)) {
      onChange([...selectedValues, value]);
    }
  };

  const handleRemove = (value: string) => {
    onChange(selectedValues.filter((v) => v !== value));
  };

  const getLabel = (value: string) => {
    return options.find((opt) => opt.value === value)?.label || value;
  };

  const availableOptions = options.filter((opt) => !selectedValues.includes(opt.value));

  return (
    <div className="space-y-2">
      <label className="text-[14px] font-medium text-gray-700">{label}</label>

      {/* Dropdown */}
      <SelectRadix.Root open={isOpen} onOpenChange={setIsOpen} onValueChange={handleSelect}>
        <SelectRadix.Trigger className="flex h-[52px] w-full items-center justify-between rounded-input bg-primary-light px-4 text-[16px] text-gray-800 outline-none transition-colors hover:bg-primary-light/80 focus:ring-2 focus:ring-primary data-[placeholder]:text-gray-400">
          <SelectRadix.Value placeholder={placeholder} />
          <SelectRadix.Icon className="ml-2">
            <ChevronDown className="h-4 w-4 text-gray-600" />
          </SelectRadix.Icon>
        </SelectRadix.Trigger>

        <SelectRadix.Portal>
          <SelectRadix.Content
            className="relative z-50 overflow-hidden rounded-md bg-white shadow-lg border border-gray-200 data-[state=open]:animate-slideUpAndFade data-[state=closed]:animate-slideDownAndFade"
            position="popper"
            sideOffset={5}
          >
            <SelectRadix.Viewport className="p-1 max-h-60 overflow-y-auto">
              {availableOptions.length === 0 ? (
                <div className="px-3 py-2 text-[14px] text-gray-500">No options available</div>
              ) : (
                availableOptions.map((option) => (
                  <SelectRadix.Item
                    key={option.value}
                    value={option.value}
                    className="relative flex h-[35px] select-none items-center rounded-md px-8 pr-[35px] text-[14px] leading-none text-gray-800 data-[disabled]:pointer-events-none data-[highlighted]:bg-primary-light data-[highlighted]:text-primary data-[highlighted]:focus:outline-none cursor-pointer"
                  >
                    <SelectRadix.ItemText>{option.label}</SelectRadix.ItemText>
                  </SelectRadix.Item>
                ))
              )}
            </SelectRadix.Viewport>
          </SelectRadix.Content>
        </SelectRadix.Portal>
      </SelectRadix.Root>

      {/* Selected Tags */}
      {selectedValues.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {selectedValues.map((value) => (
            <div
              key={value}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 text-[13px] font-medium rounded-md border border-gray-300"
            >
              <span>{getLabel(value)}</span>
              <button
                type="button"
                onClick={() => handleRemove(value)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

