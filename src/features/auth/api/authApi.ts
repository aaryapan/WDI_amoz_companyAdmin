import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  LoginRequest,
  LoginResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  SendOTPRequest,
  SendOTPResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  User,
} from '@/types/api.types';
import { API_BASE_URL, AUTH_TOKEN_KEY } from '@/utils/constants';
import { getStorageItem } from '@/utils/helpers';

/**
 * RTK Query API for authentication endpoints
 * Handles login, OTP verification, password reset, etc.
 */

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      const token = getStorageItem(AUTH_TOKEN_KEY);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['User'],
  endpoints: (builder) => ({
    /**
     * Login with email and password
     */
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),

    /**
     * Verify OTP after login
     */
    verifyOTP: builder.mutation<VerifyOTPResponse, VerifyOTPRequest>({
      query: (data) => ({
        url: '/auth/verify-otp',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),

    /**
     * Send OTP to email for password reset
     */
    sendOTP: builder.mutation<SendOTPResponse, SendOTPRequest>({
      query: (data) => ({
        url: '/auth/send-otp',
        method: 'POST',
        body: data,
      }),
    }),

    /**
     * Reset password with OTP
     */
    resetPassword: builder.mutation<ResetPasswordResponse, ResetPasswordRequest>({
      query: (data) => ({
        url: '/auth/reset-password',
        method: 'POST',
        body: data,
      }),
    }),

    /**
     * Get current user profile
     */
    getUser: builder.query<User, void>({
      query: () => '/auth/me',
      providesTags: ['User'],
    }),

    /**
     * Logout user
     */
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useLoginMutation,
  useVerifyOTPMutation,
  useSendOTPMutation,
  useResetPasswordMutation,
  useGetUserQuery,
  useLogoutMutation,
} = authApi;

