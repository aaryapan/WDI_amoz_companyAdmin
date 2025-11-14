import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '@/components/ui';
// import { useLoginMutation } from '@/features/auth/api/authApi'; // Uncomment for API integration
import { useAuth } from '@/contexts/AuthContext';
import { useApp } from '@/contexts/AppContext';
import { ROUTES } from '@/utils/constants';
import { isValidEmail } from '@/utils/helpers';

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showNotification } = useApp();
  // const [loginMutation, { isLoading }] = useLoginMutation(); // Uncomment for API integration

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // For demo/testing: Always navigate to OTP page
    // In production, this would call the API first
    navigate(ROUTES.VERIFY_OTP, { state: { email } });
    showNotification('info', 'Please enter the OTP sent to your email');

    /* 
    // Production code with API integration:
    try {
      const response = await loginMutation({ email, password }).unwrap();
      
      // If response requires OTP verification
      if (!response.token) {
        navigate(ROUTES.VERIFY_OTP, { state: { email } });
        showNotification('info', 'OTP sent to your email');
        return;
      }

      // Direct login without OTP
      login(response.user, response.token, response.refreshToken);
      showNotification('success', 'Login successful!');
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      const err = error as { data?: { message?: string } };
      const errorMessage = err.data?.message || 'Login failed. Please try again.';
      
      if (errorMessage.toLowerCase().includes('password')) {
        setErrors({ password: 'Incorrect Password try again' });
      } else {
        showNotification('error', errorMessage);
      }
    }
    */
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-[60px] items-center">
      {/* Header */}
      <div className="flex flex-col gap-[15px] items-center w-full">
        <h1 className="font-semibold text-title text-font-500 text-center leading-[1.2]">
          Admin access – log in
        </h1>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-6 w-full max-w-[653px]">
        <Input
          label="Enter your Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          placeholder="Enter your email"
          fullWidth
          autoComplete="email"
        />

        <div className="w-full">
          <Input
            label="Enter Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            placeholder="Enter your password"
            fullWidth
            autoComplete="current-password"
          />
          {!errors.password && (
            <button
              type="button"
              onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
              className="text-[16px] font-semibold text-primary-dark mt-2 hover:underline focus:underline focus:outline-none"
            >
              Forgot Password?
            </button>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <Button type="submit" fullWidth className="max-w-[653px]">
        Next
      </Button>
    </form>
  );
};

