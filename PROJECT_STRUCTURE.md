# AMOZ Admin - Project Structure & Documentation

## 🎯 Overview

Production-ready React 18 + TypeScript admin panel built following **WDI Coding Standards** with authentication screens implemented from Figma designs.

## 📁 Project Structure

```
src/
├── app/                          # Redux store configuration
│   ├── store.ts                  # Redux store with RTK Query
│   └── hooks.ts                  # Typed Redux hooks (useAppDispatch, useAppSelector)
│
├── features/                     # Feature-based modules
│   └── auth/                     # Authentication feature
│       ├── api/
│       │   └── authApi.ts        # RTK Query API slice for auth endpoints
│       └── components/
│           ├── AuthLayout.tsx    # Shared layout for auth pages
│           ├── LoginForm.tsx     # Login form component
│           ├── OTPVerificationForm.tsx  # OTP verification component
│           ├── ForgotPasswordForm.tsx   # Forgot password component
│           ├── ResetPasswordForm.tsx    # Reset password component
│           └── index.ts          # Barrel exports
│
├── contexts/                     # React Context providers
│   ├── ThemeContext.tsx          # Theme management (light/dark)
│   ├── AuthContext.tsx           # Authentication state
│   └── AppContext.tsx            # Global app state (notifications)
│
├── components/                   # Shared UI components
│   └── ui/                       # Radix UI wrappers
│       ├── Button.tsx            # Button component with variants
│       ├── Input.tsx             # Input component with validation
│       ├── OTPInput.tsx          # 4-digit OTP input component
│       └── index.ts              # Barrel exports
│
├── hooks/                        # Custom hooks
│   ├── useLocalStorage.ts        # LocalStorage hook
│   └── useDebounce.ts            # Debounce hook
│
├── types/                        # TypeScript types
│   ├── common.types.ts           # Common shared types
│   └── api.types.ts              # API request/response types
│
├── utils/                        # Utility functions
│   ├── constants.ts              # App constants
│   └── helpers.ts                # Helper functions
│
├── pages/                        # Route-level pages
│   ├── Login.tsx                 # Login page
│   ├── VerifyOTP.tsx             # OTP verification page
│   ├── ForgotPassword.tsx        # Forgot password page
│   ├── ResetPassword.tsx         # Reset password page
│   └── Dashboard.tsx             # Dashboard (protected)
│
├── Routes/                       # Routing configuration
│   ├── nav.ts                    # Navigation metadata
│   ├── routes.ts                 # Route definitions
│   └── ProtectedRoute.tsx        # Protected route wrapper
│
├── styles/                       # Styling
│   ├── theme.ts                  # Design tokens from Figma
│   └── globals.css               # Global styles with Tailwind
│
├── App.tsx                       # Main App component
├── main.tsx                      # App entry point
└── vite-env.d.ts                 # Vite TypeScript definitions
```

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### 3. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Colors (from Figma)

```typescript
Primary: #35898B
Primary Light: #EEFCFD
Primary Dark: #286768
Primary Border: #1F5051
Accent (Error): #EC5252
Font Primary: #000000
Font Secondary: #333333
Font Tertiary: #8A8A8A
```

### Typography

- **Font Family**: Figtree
- **Title**: 31px, semibold, line-height 1.2
- **Button**: 22px, semibold
- **Label**: 18px, regular
- **Input**: 16px, regular

### Spacing

- XS: 4px
- SM: 8px
- MD: 10px
- LG: 12px
- XL: 15px
- 2XL: 16px
- 3XL: 24px
- 4XL: 40px
- 5XL: 60px

### Border Radius

- SM: 5px (cards)
- Input: 8px
- Button: 12px

## 📄 Implemented Pages

### 1. Login (`/login`)

**Features:**
- Email and password input
- Form validation
- Error handling with visual feedback
- "Forgot Password?" link
- Auto-redirect to OTP verification if needed
- Auto-redirect to dashboard on success

**States:**
- Default (empty form)
- Error state (incorrect password)
- Loading state

### 2. OTP Verification (`/verify-otp`)

**Features:**
- 4-digit OTP input
- Auto-focus and auto-advance
- Keyboard navigation (arrows, backspace)
- Paste support
- Auto-submit on completion
- Error handling

**Navigation:**
- Receives email from login page
- Redirects to dashboard on success

### 3. Forgot Password (`/forgot-password`)

**Features:**
- Email input with "Send OTP" button
- OTP input after email verification
- Auto-redirect to reset password on OTP completion

**States:**
- Email entry
- OTP entry (after email verification)

### 4. Reset Password (`/reset-password`)

**Features:**
- New password input
- Confirm password input
- Password validation (min 8 characters)
- Match validation
- Success redirect to login

**Navigation:**
- Receives email and OTP from forgot password page
- Redirects to login on success

### 5. Dashboard (`/dashboard`)

**Features:**
- Protected route (requires authentication)
- Displays user info
- Placeholder for future content

## 🔐 Authentication Flow

### Login Flow

```
1. User enters email/password → Submit
2. API call to /auth/login
   ├─ If requires OTP → Navigate to /verify-otp
   └─ If success → Store token → Navigate to /dashboard
```

### OTP Verification Flow

```
1. Receive email from login page
2. User enters 4-digit OTP
3. API call to /auth/verify-otp
4. Store token → Navigate to /dashboard
```

### Password Reset Flow

```
1. User enters email → Click "Send OTP"
2. API call to /auth/send-otp
3. User enters OTP → Navigate to /reset-password
4. User enters new password + confirmation
5. API call to /auth/reset-password
6. Navigate to /login
```

## 🛠️ State Management

### RTK Query (Server State)

All API calls use RTK Query:

```typescript
// Auth API endpoints
useLoginMutation()
useVerifyOTPMutation()
useSendOTPMutation()
useResetPasswordMutation()
useGetUserQuery()
useLogoutMutation()
```

### Context API (Global UI State)

#### AuthContext

```typescript
const { user, token, isAuthenticated, login, logout, updateUser } = useAuth();
```

#### ThemeContext

```typescript
const { theme, toggleTheme, setTheme } = useTheme();
```

#### AppContext

```typescript
const { notifications, showNotification, removeNotification } = useApp();
```

## 🧩 Component Usage

### Button

```tsx
import { Button } from '@/components/ui';

<Button variant="primary" size="md" fullWidth isLoading={false}>
  Click Me
</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'ghost' | 'danger'
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean
- `isLoading`: boolean

### Input

```tsx
import { Input } from '@/components/ui';

<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error="Invalid email"
  helperText="Enter your email address"
  fullWidth
/>
```

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `fullWidth`: boolean
- `endAdornment`: ReactNode

### OTPInput

```tsx
import { OTPInput } from '@/components/ui';

<OTPInput
  label="Enter OTP"
  length={4}
  value={otp}
  onChange={setOTP}
  onComplete={(value) => handleSubmit(value)}
  error={hasError}
/>
```

**Props:**
- `length`: number (default: 4)
- `value`: string
- `onChange`: (value: string) => void
- `onComplete`: (value: string) => void
- `error`: boolean
- `disabled`: boolean
- `label`: string

## 🔧 TypeScript Configuration

The project uses **strict mode** TypeScript:

- No `any` types allowed
- All function parameters typed
- All return types explicit
- Strict null checks enabled

## 🎯 Code Standards Compliance

### ✅ WDI Standards Implemented

1. **Project Structure**: Exact folder structure as specified
2. **State Management**: RTK Query for API, Context for UI state
3. **Routing**: React Router DOM with protected routes
4. **Component Pattern**: Functional components with typed props
5. **TypeScript**: Strict mode, no `any`
6. **Absolute Imports**: `@/` path aliases
7. **One Component Per File**: Enforced
8. **Code Splitting**: React.lazy for route pages
9. **Loading/Error States**: Implemented on all API calls
10. **Radix UI**: Wrapped in custom components
11. **Tailwind CSS**: Design tokens integrated

## 📦 Next Steps

To add more features, follow this pattern:

### 1. Create New Feature Module

```
src/features/customers/
├── api/
│   └── customersApi.ts
├── components/
│   └── CustomerList.tsx
└── slices/
    └── customersSlice.ts
```

### 2. Add Route

```typescript
// src/Routes/routes.ts
CUSTOMERS: {
  path: '/customers',
  requiresAuth: true,
  title: 'Customers',
}
```

### 3. Create Page

```typescript
// src/pages/Customers.tsx
import { lazy } from 'react';
export default lazy(() => import('@/features/customers/components/CustomerList'));
```

### 4. Add to App.tsx

```tsx
<Route
  path={ROUTES.CUSTOMERS}
  element={
    <ProtectedRoute>
      <Customers />
    </ProtectedRoute>
  }
/>
```

## 🐛 Troubleshooting

### API Connection Issues

If you get CORS errors or connection refused:

1. Check `VITE_API_BASE_URL` in `.env`
2. Ensure backend is running
3. Check backend CORS configuration

### TypeScript Errors

Run type checking:

```bash
npx tsc --noEmit
```

### Linter Errors

Run ESLint:

```bash
npm run lint
```

## 📝 License

Proprietary - AMOZ Admin Panel

