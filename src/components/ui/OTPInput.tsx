import React, { useRef, useEffect, ChangeEvent, KeyboardEvent } from 'react';

export interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  label?: string;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 4,
  value,
  onChange,
  onComplete,
  error = false,
  disabled = false,
  label,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Auto-focus first input on mount
    if (inputRefs.current[0] && !disabled) {
      inputRefs.current[0].focus();
    }
  }, [disabled]);

  useEffect(() => {
    // Call onComplete when all digits are filled
    if (value.length === length && onComplete) {
      onComplete(value);
    }
  }, [value, length, onComplete]);

  const handleChange = (index: number, e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;

    // Only allow single digit
    if (newValue.length > 1) {
      return;
    }

    // Only allow numbers
    if (newValue && !/^\d$/.test(newValue)) {
      return;
    }

    // Update value
    const newOTP = value.split('');
    newOTP[index] = newValue;
    const updatedValue = newOTP.join('');
    onChange(updatedValue);

    // Move to next input if digit was entered
    if (newValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    // Move to next input on arrow right
    if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Move to previous input on arrow left
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').trim();

    // Only process if pasted data is all digits
    if (/^\d+$/.test(pastedData)) {
      const newValue = pastedData.slice(0, length);
      onChange(newValue);

      // Focus last filled input or last input
      const focusIndex = Math.min(newValue.length, length - 1);
      inputRefs.current[focusIndex]?.focus();
    }
  };

  const baseStyles =
    'w-[69px] h-[65px] bg-primary-light rounded-input text-center text-[16px] font-normal text-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed border';

  const errorStyles = error
    ? 'border-accent'
    : 'border-primary-border';
  
  const focusStyles = 'hover:border-primary focus:border-primary';

  return (
    <div className="flex flex-col gap-[10px] w-full">
      {label && (
        <label className="text-label font-normal text-font-secondary">
          {label}
        </label>
      )}
      <div className="flex gap-[10px]">
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[index] || ''}
            onChange={(e) => handleChange(index, e)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            className={`${baseStyles} ${errorStyles} ${focusStyles}`}
            aria-label={`OTP digit ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

