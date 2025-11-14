import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, OTPInput } from '@/components/ui';
import { useSendOTPMutation } from '@/features/auth/api/authApi';
import { useApp } from '@/contexts/AppContext';
import { ROUTES, OTP_LENGTH } from '@/utils/constants';
import { isValidEmail } from '@/utils/helpers';

export const ForgotPasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const { showNotification } = useApp();
  const [sendOTPMutation, { isLoading }] = useSendOTPMutation();

  const [email, setEmail] = useState('');
  const [otp, setOTP] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpError, setOtpError] = useState(false);

  const handleSendOTP = async () => {
    if (!email) {
      setEmailError('Email is required');
      return;
    }

    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email');
      return;
    }

    try {
      await sendOTPMutation({ email }).unwrap();
      setOtpSent(true);
      setEmailError('');
      showNotification('success', 'OTP sent to your email');
    } catch (err) {
      const error = err as { data?: { message?: string } };
      showNotification('error', error.data?.message || 'Failed to send OTP');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otpSent) {
      await handleSendOTP();
      return;
    }

    if (otp.length !== OTP_LENGTH) {
      setOtpError(true);
      showNotification('error', 'Please enter complete OTP');
      return;
    }

    // Navigate to reset password with email and OTP
    navigate(ROUTES.RESET_PASSWORD, { state: { email, otp } });
  };

  const handleOTPComplete = (otpValue: string) => {
    if (otpValue.length === OTP_LENGTH) {
      navigate(ROUTES.RESET_PASSWORD, { state: { email, otp: otpValue } });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-[60px] items-center">
      {/* Header */}
      <div className="flex flex-col gap-[15px] items-center w-full">
        <h1 className="font-semibold text-title text-font-500 text-center leading-[1.2]">
          Reset Your Password
        </h1>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-6 w-full max-w-[653px]">
        {/* Email Input with Send OTP button */}
        <Input
          label="Enter your email id"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={emailError}
          placeholder="sadiq@gmail.com"
          fullWidth
          endAdornment={
            <button
              type="button"
              onClick={handleSendOTP}
              className="text-input font-semibold text-primary-dark hover:underline focus:underline focus:outline-none whitespace-nowrap"
              disabled={isLoading || !email}
            >
              Send OTP
            </button>
          }
        />

        {/* OTP Input - Always visible as per Figma */}
        <OTPInput
          label="Enter OTP"
          length={OTP_LENGTH}
          value={otp}
          onChange={(value) => {
            setOTP(value);
            setOtpError(false);
          }}
          onComplete={handleOTPComplete}
          error={otpError}
          disabled={!otpSent}
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        isLoading={isLoading}
        fullWidth
        className="max-w-[653px]"
        disabled={!otpSent || otp.length !== OTP_LENGTH}
      >
        Next
      </Button>
    </form>
  );
};

