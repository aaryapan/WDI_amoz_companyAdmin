import React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { ChevronDown, Check } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  error?: boolean;
  disabled?: boolean;
  className?: string;
}

/**
 * Select Component - Radix UI Select wrapper
 * Follows WDI Coding Standards for consistent dropdown behavior
 */
export const Select: React.FC<SelectProps> = ({
  label,
  placeholder = 'Select an option',
  value,
  onChange,
  options,
  error = false,
  disabled = false,
  className = '',
}) => {
  const baseStyles =
    'w-full bg-primary-light px-4 py-[16.5px] rounded-input font-normal text-[16px] transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed border';
  
  const errorStyles = error
    ? 'border-accent'
    : 'border-primary-border';
  
  const focusStyles = 'hover:border-primary';

  return (
    <div className={`flex flex-col gap-[10px] w-full ${className}`}>
      {label && (
        <label className="capitalize font-normal text-label text-font-secondary">
          {label}
        </label>
      )}
      
      <SelectPrimitive.Root value={value} onValueChange={onChange} disabled={disabled}>
        <SelectPrimitive.Trigger
          className={`${baseStyles} ${errorStyles} ${focusStyles} flex items-center justify-between`}
        >
          <SelectPrimitive.Value placeholder={placeholder}>
            {value ? (
              <span className="text-gray-800">
                {options.find((opt) => opt.value === value)?.label || placeholder}
              </span>
            ) : (
              <span className="text-gray-400">{placeholder}</span>
            )}
          </SelectPrimitive.Value>
          <SelectPrimitive.Icon>
            <ChevronDown className="h-5 w-5 text-gray-500" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content className="overflow-hidden bg-white rounded-input border border-primary-border shadow-lg z-50">
            <SelectPrimitive.Viewport className="p-1">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex items-center px-8 py-2 text-[16px] text-gray-800 rounded-sm outline-none cursor-pointer select-none hover:bg-primary-light focus:bg-primary-light data-[state=checked]:bg-primary-light"
                >
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="absolute left-2 inline-flex items-center">
                    <Check className="h-4 w-4 text-primary" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
    </div>
  );
};

