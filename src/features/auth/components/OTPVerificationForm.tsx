import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button, OTPInput } from '@/components/ui';
// import { useVerifyOTPMutation } from '@/features/auth/api/authApi'; // Uncomment for API integration
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { ROUTES, OTP_LENGTH } from '@/utils/constants';

export const OTPVerificationForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const { showNotification } = useApp();
  // const [verifyOTPMutation, { isLoading }] = useVerifyOTPMutation(); // Uncomment for API integration

  const email = (location.state as { email?: string })?.email || '';
  const [otp, setOTP] = useState('');
  const [error, setError] = useState(false);

  const handleOTPComplete = async (otpValue: string) => {
    if (otpValue.length === OTP_LENGTH) {
      await handleSubmit(otpValue);
    }
  };

  const handleSubmit = async (otpValue?: string) => {
    const otpToVerify = otpValue || otp;

    if (otpToVerify.length !== OTP_LENGTH) {
      setError(true);
      showNotification('error', 'Please enter complete OTP');
      return;
    }

    if (!email) {
      showNotification('error', 'Email not found. Please login again.');
      navigate(ROUTES.LOGIN);
      return;
    }

    // Demo mode: Simulate successful OTP verification
    const mockUser = {
      id: '1',
      email: email,
      name: 'Demo User',
      role: 'admin' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    login(mockUser, 'demo-token-12345', 'demo-refresh-token');
    showNotification('success', 'Login successful!');
    navigate(ROUTES.DASHBOARD);

    /*
    // Production code with API:
    try {
      const response = await verifyOTPMutation({ email, otp: otpToVerify }).unwrap();
      login(response.user, response.token, response.refreshToken);
      showNotification('success', 'Login successful!');
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      setError(true);
      const error = err as { data?: { message?: string } };
      showNotification('error', error.data?.message || 'Invalid OTP. Please try again.');
    }
    */
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit();
      }}
      className="w-full flex flex-col gap-[60px] items-center"
    >
      {/* Header */}
      <div className="flex flex-col gap-2 items-center w-full">
        <h1 className="font-semibold text-title text-font-500 text-center leading-[1.2]">
          Enter OTP
        </h1>
        <p className="text-label font-normal text-font-secondary text-center">
          Enter OTP that we've sent on your mail {email}
        </p>
      </div>

      {/* OTP Input */}
      <div className="w-full max-w-[653px]">
        <OTPInput
          label="Enter OTP"
          length={OTP_LENGTH}
          value={otp}
          onChange={(value) => {
            setOTP(value);
            setError(false);
          }}
          onComplete={handleOTPComplete}
          error={error}
        />
      </div>

      {/* Submit Button */}
      <Button type="submit" fullWidth className="max-w-[653px]">
        Log In
      </Button>
    </form>
  );
};

