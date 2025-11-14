import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button, Input } from '@/components/ui';
import { useResetPasswordMutation } from '@/features/auth/api/authApi';
import { useApp } from '@/contexts/AppContext';
import { ROUTES, PASSWORD_MIN_LENGTH } from '@/utils/constants';
import { isValidPassword } from '@/utils/helpers';

export const ResetPasswordForm: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { showNotification } = useApp();
  const [resetPasswordMutation, { isLoading }] = useResetPasswordMutation();

  const email = (location.state as { email?: string })?.email || '';
  const otp = (location.state as { otp?: string })?.otp || '';

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    newPassword?: string;
    confirmPassword?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: { newPassword?: string; confirmPassword?: string } = {};

    if (!newPassword) {
      newErrors.newPassword = 'Password is required';
    } else if (!isValidPassword(newPassword, PASSWORD_MIN_LENGTH)) {
      newErrors.newPassword = `Password must be at least ${PASSWORD_MIN_LENGTH} characters`;
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !otp) {
      showNotification('error', 'Invalid session. Please start over.');
      navigate(ROUTES.FORGOT_PASSWORD);
      return;
    }

    if (!validateForm()) {
      return;
    }

    try {
      await resetPasswordMutation({
        email,
        otp,
        newPassword,
        confirmPassword,
      }).unwrap();

      showNotification('success', 'Password reset successfully!');
      navigate(ROUTES.LOGIN);
    } catch (err) {
      const error = err as { data?: { message?: string } };
      showNotification('error', error.data?.message || 'Failed to reset password');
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
        <Input
          label="Enter New password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          error={errors.newPassword}
          placeholder="Enter password"
          fullWidth
          autoComplete="new-password"
        />

        <Input
          label="Confirm New password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          placeholder="Enter password"
          fullWidth
          autoComplete="new-password"
        />
      </div>

      {/* Submit Button */}
      <Button type="submit" isLoading={isLoading} fullWidth className="max-w-[653px]">
        Reset password
      </Button>
    </form>
  );
};

