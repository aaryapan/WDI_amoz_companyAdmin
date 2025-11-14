import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  endAdornment?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      fullWidth = false,
      className = '',
      endAdornment,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substring(7)}`;
    const hasError = !!error;

    const baseStyles =
      'w-full bg-primary-light px-4 py-[16.5px] rounded-input font-normal text-[16px] text-gray-800 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed border';

    const errorStyles = hasError
      ? 'border-accent bg-accent-light focus:ring-accent'
      : 'border-primary-border';

    const widthStyle = fullWidth ? 'w-full' : '';

    const containerStyles = `flex flex-col gap-[10px] ${widthStyle}`;

    return (
      <div className={containerStyles}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-label font-normal text-font-secondary capitalize"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            id={inputId}
            className={`${baseStyles} ${errorStyles} ${className} ${endAdornment ? 'pr-12' : ''}`}
            {...props}
          />
          {endAdornment && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {endAdornment}
            </div>
          )}
        </div>
        {error && (
          <p className="text-input font-medium text-accent mt-[-2px]">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-input font-semibold text-primary-dark mt-[-2px]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

